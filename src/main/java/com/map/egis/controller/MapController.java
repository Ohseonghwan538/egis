// MapController.java
package com.map.egis.controller;

import com.map.egis.dto.ApiResponse;
import com.map.egis.dto.LocationRequestDto;
import com.map.egis.dto.RegionResponseDto;
import com.map.egis.service.MapService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/map")
@RequiredArgsConstructor
@CrossOrigin(origins = "*") // 프론트엔드 CORS 허용
public class MapController {

    private final MapService mapService;

    @GetMapping("/features")
    public ApiResponse<RegionResponseDto> getFeatureInfoFromClick(LocationRequestDto requestDto) {
        if (requestDto.getLon() == null || requestDto.getLat() == null) {
            return ApiResponse.fail("위도와 경도 값은 필수입니다.");
        }

        RegionResponseDto result = mapService.getRegionInfoByPoint(requestDto);
        if (result == null) {
            return ApiResponse.fail("해당 좌표에 대한 행정동 정보를 찾을 수 없습니다.");
        }

        return ApiResponse.success(result);
    }
}