import React from "react";
import { readyColor, StatusBadge, waitingColor } from "../../fixtures/StatusBadge.jsx";

export const Ready = () => <StatusBadge color={readyColor}>Ready for review</StatusBadge>;
export const Waiting = () => <StatusBadge color={waitingColor}>Waiting for screenshots</StatusBadge>;
