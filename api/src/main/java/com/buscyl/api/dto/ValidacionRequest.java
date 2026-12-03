package com.buscyl.api.dto;

import jakarta.validation.constraints.NotBlank;

public record ValidacionRequest(
        @NotBlank(message = "El token de reserva es obligatorio") String token) {

}
