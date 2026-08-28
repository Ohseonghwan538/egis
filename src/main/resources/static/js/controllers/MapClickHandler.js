import { createPOI } from '../geometry/point.js';

export class MapClickHandler {
    constructor(containerId = "map") {
        this.containerId = containerId;
        this.enabled = false; // 속성 보기 기능 활성화 상태
        this.initClickListener();
    }

    /**
     * 속성 보기 기능 ON/OFF 토글
     */
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    /**
     * XDWorld Canvas 클릭 이벤트 및 ScreenToMapPointEX 호출
     */
    initClickListener() {
        const container = document.getElementById(this.containerId);
        if (!container) {
            console.error(`[MapClickHandler] ID가 '${this.containerId}'인 컨테이너를 찾을 수 없습니다.`);
            return;
        }

        // container 내의 canvas 요소 탐색
        const targetElement = container.querySelector("canvas") || container;

        targetElement.addEventListener("click", (event) => {
            // 토글 상태가 OFF면 동작하지 않음
            if (!this.enabled) return;

            // Module 및 Map 객체 체크
            if (typeof Module === "undefined" || typeof Module.getMap !== "function") {
                console.warn("[MapClickHandler] XDWorld 엔진이 준비되지 않았습니다.");
                return;
            }

            const mapObj = Module.getMap();
            if (!mapObj) return;

            // 1. Canvas 기준 상대 픽셀 좌표 계산 (화면 DPI 및 오차 방지)
            const rect = targetElement.getBoundingClientRect();
            const pixelX = event.clientX - rect.left;
            const pixelY = event.clientY - rect.top;

            try {
                // 2. JSVector2D 객체 생성 (C++ Binding 필수 구조)
                if (typeof Module.JSVector2D !== "function") {
                    console.error("[MapClickHandler] Module.JSVector2D 바인딩을 찾을 수 없습니다.");
                    return;
                }

                const screenPos = new Module.JSVector2D(pixelX, pixelY);
                // 3. ScreenToMapPointEX 호출하여 3D 지형 좌표 획득
                const mapPosition = mapObj.ScreenToMapPointEX(screenPos);

                if (mapPosition) {
                    // XDWorld C++ 반환 객체의 속성 추출 (Longitude / Latitude 또는 x / y)
                    const lon = mapPosition.longitude || mapPosition.x;
                    const lat = mapPosition.latitude || mapPosition.y;
                    const alt = mapPosition.Altitude || mapPosition.z;

                    if (lon && lat && alt) {
                        console.log(`클릭한 지점 -> 경도(X): ${lon}, 위도(Y): ${lat}, 고도(Z): ${alt}`);
                        
                        // 4. 백엔드 API 호출
                        this.getFeatureInfoFromClick(lon, lat, alt);
                    } else {
                        console.warn("[MapClickHandler] 지형 바깥이나 허공을 클릭했습니다.");
                    }
                }
            } catch (error) {
                console.error("[Error] ScreenToMapPointEX 좌표 변환 중 오류 발생:", error);
            }
        });
    }

    /**
     * Spring Boot 백엔드로 위/경도 전달하여 행정동 명칭 수신
     */
    async getFeatureInfoFromClick(lon, lat, alt) {
        if (!this.enabled) return null;

        // Spring Boot API 서버 주소
        const BACKEND_API_URL = "http://localhost:8080/api/v1/map/features";

        // API 전송용 쿼리 파라미터 구성
        var params = new URLSearchParams({
            lon: lon,
            lat: lat
        });

        try {
            // 스프링 부트 서버에 위치 정보 요청
            var response = await fetch(`${BACKEND_API_URL}?${params.toString()}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            var result = await response.json();

            // 스프링 부트가 PostgreSQL(PostGIS) 연산 후 응답한 결과 처리
            if (result && result.success) {
                // 성공 시 시·군·구 명칭을 메시지로 출력
                const { sidoNm, sigunguNm, admDrNm } = result.data;
                console.log(`[Info] 선택한 위치: ${sidoNm} ${sigunguNm} ${admDrNm}`);
                createPOI(lon, lat, alt, sidoNm, sigunguNm, admDrNm);
                return result.data;
            } else {
                console.log(`[Info] 선택된 지역의 속성 정보를 읽을 수 없습니다.`);
            }
        } catch (error) {
            console.error("백엔드 지형 정보 조회 중 오류 발생:", error);
        }
    }
}