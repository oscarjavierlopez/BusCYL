package com.buscyl.api.scheduler;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.buscyl.api.service.ViajeService;

@Component
public class CronJobs {
    @Autowired
    private ViajeService viajeService;

    @Scheduled(cron = "0 0 * * * *", zone = "Europe/Madrid")
    public void comprobarViajerosNoAcudieron() {
        viajeService.comprobarViajerosNoAcudieron();
    }
}
