import { Droplets, Wind, Thermometer } from 'lucide-react';

export default function WeatherCard({ title, value, unit, icon: Icon, detail }) {
  return <article className="metric-card">
    <div className="metric-top"><span>{title}</span><span className="metric-icon"><Icon size={18} /></span></div>
    <div className="metric-value">{value}<small>{unit}</small></div>
    <p>{detail}</p>
  </article>;
}
