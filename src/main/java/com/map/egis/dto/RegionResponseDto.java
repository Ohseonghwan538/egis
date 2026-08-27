// RegionResponseDto.java (지역 명칭 응답 객체)
package com.map.egis.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RegionResponseDto {
    private String sidoNm;    // 시/도 명
    private String sigunguNm; // 시/군/구 명
    private String admDrNm;   // 행정동 명
}