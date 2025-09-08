"use client"

import { useState } from "react";

export const useBrowser = () => {
    const [intialZoomLevel, setInitialZoomLevel] = useState<number>(1);
    
    const zoomIn = () => {
        setInitialZoomLevel(intialZoomLevel + 0.1);
        document.body.style.zoom = `${intialZoomLevel + 0.1}`;
    }

    const zoomOut = () => {
        setInitialZoomLevel(intialZoomLevel - 0.1);
        document.body.style.zoom = `${intialZoomLevel - 0.1}`;
    }

    const setZoomLevel = (zoomLevel : number) => {
        setInitialZoomLevel(zoomLevel);
        document.body.style.zoom = `${zoomLevel}`;
    }
    const zoomReset = () => {
        setInitialZoomLevel(1);
        document.body.style.zoom = `${1}`;
    }

    const reloadWindow = () => {
        window.location.reload();
    }

    const toggleFullScreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch((err) => {
                console.error(`Error attempting to enable full-screen mode: ${err.message}`);
            });
        }
        else {
            document.exitFullscreen().catch((err) => {
                console.error(`Error attempting to exit full-screen mode: ${err.message}`);
            });
        }
    }

    return { zoomIn, zoomOut, setZoomLevel, zoomReset, reloadWindow, toggleFullScreen }
}