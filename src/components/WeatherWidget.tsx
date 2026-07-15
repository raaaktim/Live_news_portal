/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Cloud, Sun, CloudRain, CloudSun, Wind, Droplets, MapPin, Loader2 } from "lucide-react";
import { WeatherData } from "../types";

export default function WeatherWidget() {
  const [city, setCity] = useState("Dhaka");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchWeather = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`/api/widgets/weather?city=${city}`);
        if (!res.ok) throw new Error("Weather fetch failed");
        const data = await res.json();
        if (active) {
          setWeather(data);
        }
      } catch (err) {
        if (active) {
          setError(true);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchWeather();
    
    // Auto-refresh weather every 5 minutes
    const interval = setInterval(fetchWeather, 5 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [city]);

  const getWeatherIcon = (code: number) => {
    if (code === 0 || code === 1) return <Sun className="w-8 h-8 text-amber-500 animate-spin-slow" id="weather-sun-icon" />;
    if (code === 2 || code === 3) return <CloudSun className="w-8 h-8 text-slate-400" id="weather-cloudsun-icon" />;
    if (code >= 51 && code <= 82) return <CloudRain className="w-8 h-8 text-emerald-500" id="weather-rain-icon" />;
    return <Cloud className="w-8 h-8 text-slate-400" id="weather-cloud-icon" />;
  };

  const cities = ["Dhaka", "Chattogram", "Sylhet", "Rajshahi"];

  return (
    <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-300" id="weather-widget-container">
      {/* Translucent header strip */}
      <div className="bg-brand-green/8 px-5 py-4 border-b border-black/5 flex items-center justify-between" id="weather-widget-header">
        <h3 className="font-sans font-extrabold text-brand-dark text-xs uppercase tracking-widest flex items-center gap-2.5">
          <MapPin className="w-5 h-5 text-brand-green flex-shrink-0" /> Regional Weather
        </h3>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="text-xs font-bold text-brand-dark bg-brand-alt hover:bg-brand-alt/80 border border-black/10 py-1 px-3 rounded-lg focus:outline-hidden cursor-pointer shadow-xs transition-colors"
          id="weather-city-selector"
        >
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="p-5 md:p-6" id="weather-body">
        {loading && !weather ? (
          <div className="flex flex-col items-center justify-center py-8 text-brand-dark/50 text-xs" id="weather-loading-state">
            <Loader2 className="w-6 h-6 animate-spin text-brand-green mb-2" />
            <span className="font-bold uppercase tracking-wider text-[10px]">Retrieving meteorological data...</span>
          </div>
        ) : error ? (
          <div className="text-center py-6 text-xs text-brand-red font-bold uppercase tracking-wider" id="weather-error-state">
            Weather forecast unavailable.
          </div>
        ) : weather ? (
          <div className="flex items-center justify-between" id="weather-data-view">
            <div className="flex items-center gap-4">
              <div id="weather-icon-wrapper" className="bg-brand-alt p-2 rounded-xl border border-black/5 flex items-center justify-center shadow-xs">
                {getWeatherIcon(weather.iconCode)}
              </div>
              <div>
                <div className="text-2xl font-serif font-black text-brand-dark tracking-tight" id="weather-temp-display">
                  {weather.temp.toFixed(1)}°C
                </div>
                <div className="text-[10px] font-bold text-brand-dark/50 uppercase tracking-wider" id="weather-condition-display">
                  {weather.condition}
                </div>
              </div>
            </div>

            <div className="text-right text-[11px] text-brand-dark/70 space-y-2 border-l border-black/5 pl-5" id="weather-stats-display">
              <div className="flex items-center justify-end gap-1.5" id="weather-humidity">
                <Droplets className="w-4 h-4 text-brand-green/70" />
                <span>Humidity: <strong className="text-brand-dark font-black">{weather.humidity}%</strong></span>
              </div>
              <div className="flex items-center justify-end gap-1.5" id="weather-wind">
                <Wind className="w-4 h-4 text-brand-green/70" />
                <span>Wind: <strong className="text-brand-dark font-black">{weather.windSpeed.toFixed(1)} km/h</strong></span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
