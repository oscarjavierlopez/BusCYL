package com.buscyl.api.Config;

import static jakarta.servlet.DispatcherType.ERROR;
import static jakarta.servlet.DispatcherType.FORWARD;
import static org.springframework.security.config.Customizer.withDefaults;

import java.nio.charset.StandardCharsets;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.buscyl.api.Auth.AuthRateLimitFilter;
import com.buscyl.api.Jwt.JwtAuthenticationFilter;

import lombok.RequiredArgsConstructor;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

        @Autowired
        private JwtAuthenticationFilter jwtAuthenticationFilter;

        @Autowired
        private AuthRateLimitFilter authRateLimitFilter;

        @Autowired
        private AuthenticationProvider authProvider;

        @Bean
        public SecurityFilterChain securityFilterChain(HttpSecurity http) {
                return http
                                .csrf(csrf -> csrf.disable())
                                .cors(withDefaults())
                                .authorizeHttpRequests(authRequest -> authRequest
                                                .dispatcherTypeMatchers(FORWARD, ERROR).permitAll()
                                                .requestMatchers("/auth/**").permitAll()
                                                .requestMatchers("/usuarios", "/usuarios/**").hasRole("ADMINISTRADOR")
                                                .requestMatchers("/empresas", "/empresas/**").hasRole("ADMINISTRADOR")
                                                .requestMatchers("/localidades", "/localidades/**").permitAll()
                                                .requestMatchers("/invitaciones", "/invitaciones/**")
                                                .hasRole("ADMINISTRADOR")
                                                .requestMatchers("/roles").hasRole("ADMINISTRADOR")
                                                .requestMatchers("/autobuses", "/autobuses/**")
                                                .hasRole("COORDINADOR_EMPRESA")
                                                .requestMatchers("/conductores", "/conductores/**")
                                                .hasRole("COORDINADOR_EMPRESA")
                                                .requestMatchers(HttpMethod.GET, "/viajes/*/asientos")
                                                .hasRole("PASAJERO")
                                                .requestMatchers(HttpMethod.GET, "/viajes/me/*/qr")
                                                .hasRole("PASAJERO")
                                                .requestMatchers(HttpMethod.GET, "/viajes/me", "/viajes/me/*")
                                                .hasAnyRole("PASAJERO", "CONDUCTOR")
                                                .requestMatchers(HttpMethod.GET, "/viajes", "/viajes/**")
                                                .hasAnyRole("COORDINADOR_EMPRESA", "PASAJERO")
                                                .requestMatchers(HttpMethod.PATCH, "/viajes/*/iniciar",
                                                                "/viajes/*/finalizar")
                                                .hasRole("CONDUCTOR")
                                                .requestMatchers(HttpMethod.POST, "/viajes/*/validar")
                                                .hasRole("CONDUCTOR")
                                                .requestMatchers("/viajes", "/viajes/**").hasRole("COORDINADOR_EMPRESA")
                                                .requestMatchers("/reservas", "/reservas/**").hasRole("PASAJERO")
                                                .anyRequest().authenticated())
                                .exceptionHandling(exceptionHandling -> exceptionHandling
                                                .authenticationEntryPoint((request, response, exception) -> {
                                                        response.setStatus(HttpStatus.UNAUTHORIZED.value());
                                                        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                                                        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
                                                        response.getWriter().write(
                                                                        "{\"error\":\"Se requiere un token de autenticación válido\"}");
                                                })
                                                .accessDeniedHandler((request, response, exception) -> {
                                                        response.setStatus(HttpStatus.FORBIDDEN.value());
                                                        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
                                                        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
                                                        response.getWriter().write(
                                                                        "{\"error\":\"No tienes permisos para acceder a este recurso\"}");
                                                }))
                                .sessionManagement(
                                                sessionManager -> sessionManager
                                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                                .authenticationProvider(authProvider)
                                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                                .addFilterBefore(authRateLimitFilter, JwtAuthenticationFilter.class)
                                .build();

        }
}
