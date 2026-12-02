"use client";
import { useEffect } from "react";
import { ensureDeviceId } from "@/lib/client";

/** Makes sure the device id cookie exists before any sign-up (also Google/Facebook links, which are plain navigations). */
export function DeviceId() {
  useEffect(() => { ensureDeviceId(); }, []);
  return null;
}
