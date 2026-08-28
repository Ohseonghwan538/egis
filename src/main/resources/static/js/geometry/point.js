export function createPOI(lon, lat, alt, sidoNm, sigunguNm, admDrNm) {
    var layerList = new Module.JSLayerList(true);
    var poiLayer = layerList.createLayer("POI_TEST", Module.ELT_3DPOINT);

    var img = new Image();
    img.onload = function () {
        // Draw image on canvas after loading
        var canvas = document.createElement('canvas');
        var ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // 타임스탬프를 이용한 고유 ID 생성 (중복 방지)
        var uniquePoiId = "POI_" + Date.now();
        var poi = Module.createPoint(uniquePoiId);

        // Create image POI
        poi.setPosition(new Module.JSVector3D(lon, lat, alt));
        poi.setImage(ctx.getImageData(0, 0, this.width, this.height).data, this.width, this.height);

        // 
        poi.setText(`선택한 위치: ${sidoNm} ${sigunguNm} ${admDrNm}`);

        // POI 전용 레이어에 추가
        poiLayer.addObject(poi, 0);
    };
    img.layer = poiLayer;
    img.src = "../../data/NO.png"
}