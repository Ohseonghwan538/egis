import { tileLayer } from './layers/TileLayer.js';
import { ghostSymbolLayer } from './layers/GhostSymbolLayer.js';
import { wmsLayerSIG, wmsLayerADM } from "./layers/GeoserverWmsLayer.js";
import { mouseEvents } from './controllers/ObjectController.js';
import { MapClickHandler } from "./controllers/MapClickHandler.js";

// 속성 보기 기능을 다루기 위한 Handler API 선언
let mapClickHandler = null;

// 3D 엔진 로드 완료 후 실행
window.addEventListener("XDWorldLoaded", function () {
    console.log("🚀 3D 엔진 초기화 완료");

    // 1. 레이어 및 베이스 이벤트 초기화    
    tileLayer.init(); // 건물 타일 레이어 초기화
    wmsLayerSIG.init(); // 전국 시/군/구 경계 레이어 초기화    
    wmsLayerADM.init(); // 전국 행정동 경계 레이어 초기화
    
    mapClickHandler = new MapClickHandler("map"); // Handler API 호출
    mouseEvents(); // 오브젝트 컨트롤러 호출

    // 2. 통합 컨트롤 패널 이벤트 위임 (이벤트 핸들러 1개만 바인딩하여 메모리 최적화)
    const controlPanel = document.getElementById("map-control-panel");

    if (controlPanel) {
        controlPanel.addEventListener("click", (event) => {
            const btn = event.target.closest(".panel-btn");
            if (!btn) return;

            const action = btn.dataset.action;

            switch (action) {
                // GhostSymbol Layer 생성
                case "add-layer":
                    ghostSymbolLayer.init();
                    break;

                // GhostSymbol 토글
                case "toggle-layer": {
                    const isVisible = ghostSymbolLayer.toggleLayer();
                    btn.innerText = isVisible ? "🌏 ghostsymbol layer 끄기" : "🌏 ghostsymbol layer 켜기";
                    break;
                }

                // WMS 시군구 경계 레이어 토글
                case "toggle-korea-sig": {
                    const isVisible = wmsLayerSIG.toggleVisible();
                    btn.innerText = isVisible ? "🗺️ 시/군/구 경계 끄기" : "🗺️ 시/군/구 경계 켜기";
                    console.log(`[WmsLayer] 시군구 경계 가시성: ${isVisible ? 'ON' : 'OFF'}`);
                    break;
                }

                // WMS 서울시 행정동 경계 레이어 토글
                case "toggle-seoul-sig": {
                    const isVisible = wmsLayerADM.toggleVisible();
                    btn.innerText = isVisible ? "🏟 행정동 경계 끄기" : "🏟 행정동 경계 켜기";
                    console.log(`[WmsLayer] 시군구 경계 가시성: ${isVisible ? 'ON' : 'OFF'}`);
                    break;
                }

                // 건물 레이어 토글
                case "toggle-building": {
                    const isVisible = tileLayer.toggleLayer();
                    btn.innerText = isVisible ? "🏢 건물 레이어 끄기" : "🏢 건물 레이어 켜기";
                    break;
                }

                // 속성 시각화 제어 토글
                case "toggle-attribute": {
                    if (!mapClickHandler) {
                        console.warn("[Attribute View] 지도 엔진 및 핸들러가 아직 준비되지 않았습니다.");
                        break;
                    }

                    // 핸들러 내부의 enabled 상태를 반전시키고 결과를 받아옴 (true: OFF, false: ON)
                    const isVisibleAttributes = mapClickHandler.toggle();
                    

                    // UI 텍스트 및 로그 업데이트
                    btn.innerText = isVisibleAttributes ? "🥽 속성 보기 기능 끄기" : "🥽 속성 보기 기능 켜기";
                    console.log(`[Attribute View] 속성 보기: ${isVisibleAttributes ? 'ON' : 'OFF'}`);
                    break;
                }

                // 늑대 생성
                case "add-wolf":
                    ghostSymbolLayer.createNextWolf();
                    break;

            }
        });
    }
});