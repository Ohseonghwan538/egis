// MapMapper.java
package com.map.egis.mapper;

import com.map.egis.dto.RegionResponseDto;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface MapMapper {
    RegionResponseDto findRegionInfoByPoint(@Param("lon") Double lon, @Param("lat") Double lat);
}