// LocationRequestDto.java (위/경도 요청 객체)
package com.map.egis.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LocationRequestDto {
    private Double lon; // 경도 (Longitude)
    private Double lat; // 위도 (Latitude)
}