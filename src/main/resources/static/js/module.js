var Module = {

	locateFile : function(s) {
		return "https://cdn.xdworld.kr/stable/"+ s;
	},
	postRun: function() {
		
		// Call engine initialization API(essential)
		Module.initialize({
			container: document.getElementById("map"),
			terrain : {
				dem : {
					url : "https://xdworld.vworld.kr",
					name : "dem",
					servername : "XDServer3d",
					encoding : true
				},
				image : {
					url : "https://xdworld.vworld.kr",
					name : "tile",
					servername : "XDServer3d"
				}
			},
			worker : {
				use : true,
				path : "./worker/XDWorldWorker.js",
				count : 5
			},
			defaultKey : "eza2eBBqd!Hmd!JQ45QpEpB~#Fb!EQBmeFDP4FEPDzb1dFg21I=="
		});
        // 서울 좌표 (고도 低)
        // Module.getViewCamera().setLocation(new Module.JSVector3D(126.92416038220622, 37.52166339268871, 500.0));
        // 서울 좌표 (고도 高)
        Module.getViewCamera().setLocation(new Module.JSVector3D(126.935, 37.565, 60000.0));
        // 부산 좌표
        // Module.getViewCamera().move(new Module.JSVector3D(129.1285, 35.168, 300), 45, 0, 0);

        // 엔진 초기화 완료 후 전역 이벤트로 신호 발신 (main.js가 받을 수 있도록)
        window.dispatchEvent(new CustomEvent("XDWorldLoaded"));   
    }
};
