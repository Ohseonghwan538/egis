// MapService.java
package com.map.egis.service;

import com.map.egis.dto.LocationRequestDto;
import com.map.egis.dto.RegionResponseDto;
import com.map.egis.mapper.MapMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MapService {

    private final MapMapper mapMapper;

    public RegionResponseDto getRegionInfoByPoint(LocationRequestDto requestDto) {
        return mapMapper.findRegionInfoByPoint(requestDto.getLon(), requestDto.getLat());
    }
}
