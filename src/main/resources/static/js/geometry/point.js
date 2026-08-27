var poiImageWidth = 25;
var poiImageHeight = 25;
var SHOW_POINT_LABELS = false;
var pointIdByCoordinate = new Map();

function pointCoordinateKey(coord) {
    return coord.lon.toFixed(5) + ':' + coord.lat.toFixed(5) + ':' + coord.alt.toFixed(2);
}

async function controllPoint(coord) {
    var coordinateKey = pointCoordinateKey(coord);
    var id = pointIdByCoordinate.get(coordinateKey);
    try {
        if (id !== undefined) {
            await deleteMapFeature(id);
            poiLayer.removeAtKey('POI_' + id);
            pointIdByCoordinate.delete(coordinateKey);
            console.log('POI 삭제 완료:', id);
        } else {
            // DB 저장이 성공해야만 지도 객체를 생성한다.
            id = await saveMapFeature('POINT', { type: 'Point', coordinates: [coord.lon, coord.lat, coord.alt] });
            addPointToMap(id, coord);
            console.log('POI 생성 완료:', id);
        }
        Module.XDRenderData();
    } catch (error) {
        console.error('POI 저장/삭제 실패:', error);
        alert('포인트를 저장하거나 삭제하지 못했습니다.\n' + error.message);
    }
}

function addPointToMap(id, coord) {
    var poiId = 'POI_' + id;
    if (poiLayer.keyAtObject(poiId)) return;

    var poi = Module.createPoint(poiId);
    poi.setPosition(new Module.JSVector3D(coord.lon, coord.lat, coord.alt));
    if (poiImageCanvasData) poi.setImage(poiImageCanvasData, poiImageWidth, poiImageHeight);
    // POI 텍스트는 카메라 이동 중 매 프레임 배치·충돌 계산을 유발하므로 기본적으로 표시하지 않는다.
    if (SHOW_POINT_LABELS) poi.setText('저장 지점 #' + id);
    poiLayer.addObject(poi, 0);
    pointIdByCoordinate.set(pointCoordinateKey(coord), id);
}

function pointCoordinateKey(coord) {
    return coord.lon.toFixed(5) + ':' + coord.lat.toFixed(5) + ':' + coord.alt.toFixed(2);
}

function selectPointToMap(id, coord) {
    var poiId = 'POI_' + id;
    if (poiLayer.keyAtObject(poiId)) return;

    var poi = Module.createPoint(poiId);
    poi.setPosition(new Module.JSVector3D(coord.lon, coord.lat, coord.alt));
    if (poiImageCanvasData) poi.setImage(poiImageCanvasData, poiImageWidth, poiImageHeight);
    // POI 텍스트는 카메라 이동 중 매 프레임 배치·충돌 계산을 유발하므로 기본적으로 표시하지 않는다.
    const placeInFo = getFeatureInfoFromClick(coord.lon, coord.lat);
    if (SHOW_POINT_LABELS) poi.setText('저장 지점 #' + placeInFo);
    pointIdByCoordinate.set(pointCoordinateKey(coord), id);
}


