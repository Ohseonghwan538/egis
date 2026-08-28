class GeoServerWmsLayer {
    constructor(layerId, options = {}) {
        this.layerId = layerId;
        this.layerList = null;
        this.layer = null;
        this.isVisible = true;

        const defaultOptions = {
            tileSize: 256,
            crs: "EPSG:4326",
            parameters: {
                version: "1.1.1",
                service: "WMS",
                request: "GetMap",
                format: "image/png"
            }
        };

        this.options = {
            ...defaultOptions,
            ...options,
            parameters: {
                ...defaultOptions.parameters,
                ...(options.parameters || {})
            }
        };
    }

    init() {
        if (this.layer) return false;
        this.layerList = new Module.JSLayerList(false);
        this.layer = this.layerList.createWMSLayer(this.layerId);

        if (this.layer) {
            this.layer.setBBoxOrder(true);
            const isSuccess = this.layer.setWMSProvider(this.options);

            if (isSuccess) {
                this.layer.setWMSTransparent(true);
                this.bindCameraEvent();
                console.log("WMS 레이어가 성공적으로 로드되었습니다.");
            } else {
                console.error("WMS Provider 설정에 실패했습니다.");
            }
        }
    }

    setVisible(visible) {
        if (!this.layer) return;
        this.isVisible = Boolean(visible);
        this.layer.setVisible(this.isVisible);
        this.refresh();
    }

    toggleVisible() {
        this.setVisible(!this.isVisible);
        return this.isVisible;
    }

    // 딜레이(쓰로틀링)를 제거하여 함수 방식처럼 즉시 렌더링되도록 단순화한 refresh()
    refresh() {
        if (typeof Module !== "undefined" && typeof Module.XDRenderData === "function") {
            Module.XDRenderData(); // 지연 없이 즉시 호출
        }
    }
    /**
     *  마우스 드래그 중 BBOX 실시간 재계산에 의한 렉 방지 (카메라 이동 완료 후 갱신)
     */
    bindCameraEvent() {
        if (!Module.canvas) return;

        let moveTimer = null;
        
        // 마우스 드래그/휠 동작 중에는 WMS 재요청을 멈추고, 이동이 끝났을 때 BBOX 갱신
        Module.canvas.addEventListener("mouseup", () => {
            clearTimeout(moveTimer);
            moveTimer = setTimeout(() => {
                if (typeof Module.XDRenderData === "function") {
                    Module.XDRenderData(); // BBOX 확정 후 1회만 화면 갱신
                }
            }, 150); // 150ms 딜레이 후 확정 BBOX 요청
        });
    }
    
}

export const wmsLayerSIG = new GeoServerWmsLayer("GEOSERVER_MAP_OBJECTS", {
    url: "http://localhost:8085/geoserver/map/wms?",
    layer: "map:korea_sig_utf8",
    minimumLevel: 5,   // 전국 단위 미세 타일 호출을 막기 위해 최소 줌 레벨 상향
    maximumLevel: 11
    // 이미 geoserver에서 적용시킴
    // parameters: {
    //     styles: "korea_sig_border_red"
    // }
});

export const wmsLayerADM = new GeoServerWmsLayer("GEOSERVER_MAP_OBJECTS_seoul", {
    url: "http://localhost:8085/geoserver/map/wms?",
    layer: "map:korea_adm_utf8",
    minimumLevel: 12,   // 전국 단위 미세 타일 호출을 막기 위해 최소 줌 레벨 상향
    maximumLevel: 15
    // 이미 geoserver에서 적용시킴
    // parameters: {
    //     styles: "korea_sig_border_blue"
    // }
});

