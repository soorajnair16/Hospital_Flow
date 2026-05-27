import { DeviceRecord } from "@/lib/types";
import { humanizeStatus, statusClasses } from "@/lib/status";

export function DeviceStatusTable({ devices }: { devices: DeviceRecord[] }) {
  return (
    <section className="panel overflow-hidden p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-ice/80">
            Asset Inventory
          </p>
          <h2 className="section-title mt-2 text-2xl font-semibold text-white">
            Device watchlist
          </h2>
        </div>
        <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">
          {devices.length} tracked
        </span>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-3 text-left">
          <thead className="text-xs uppercase tracking-[0.18em] text-slate-500">
            <tr>
              <th className="pb-2 pr-4 font-medium">Asset</th>
              <th className="pb-2 pr-4 font-medium">Zone</th>
              <th className="pb-2 pr-4 font-medium">Firmware</th>
              <th className="pb-2 pr-4 font-medium">Latency</th>
              <th className="pb-2 pr-4 font-medium">Failure Risk</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {devices.slice(0, 10).map(device => (
              <tr key={device.asset_id} className="rounded-[20px] bg-slate-950/35">
                <td className="rounded-l-[20px] px-4 py-4">
                  <p className="font-medium text-white">{device.name}</p>
                  <p className="text-sm text-slate-400">{device.device_type}</p>
                </td>
                <td className="px-4 py-4 text-sm text-slate-300">
                  {device.location.zone}
                </td>
                <td className="px-4 py-4 text-sm text-slate-300">
                  {device.firmware_version}
                </td>
                <td className="px-4 py-4 text-sm text-slate-300">
                  {Math.round(device.metrics.network_latency_ms)} ms
                </td>
                <td className="px-4 py-4 text-sm text-slate-300">
                  {Math.round(device.failure_probability * 100)}%
                </td>
                <td className="rounded-r-[20px] px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses[device.status]}`}
                  >
                    {humanizeStatus(device.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

