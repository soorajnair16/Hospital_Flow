import { HospitalZone, DeviceRecord } from "@/lib/types";
import { humanizeStatus, statusClasses } from "@/lib/status";

function normalizePosition(
  value: number,
  min: number,
  max: number,
  start: number,
  end: number
) {
  if (max === min) {
    return (start + end) / 2;
  }

  return start + ((value - min) / (max - min)) * (end - start);
}

export function HospitalMap({
  zones,
  devices
}: {
  zones: HospitalZone[];
  devices: DeviceRecord[];
}) {
  return (
    <section className="panel hud-grid p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-ice/80">
            Live Hospital Map
          </p>
          <h2 className="section-title mt-2 text-2xl font-semibold text-white">
            Department-level operational posture
          </h2>
        </div>
        <div className="flex gap-2 text-xs text-slate-300">
          <span className="rounded-full bg-mint/15 px-3 py-1 text-mint">
            Green
          </span>
          <span className="rounded-full bg-amber/15 px-3 py-1 text-amber">
            Yellow
          </span>
          <span className="rounded-full bg-coral/15 px-3 py-1 text-coral">
            Red
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {zones.map(zone => {
          const zoneDevices = devices.filter(
            device => device.location.zone === zone.label
          );
          const xs = zoneDevices.map(device => device.location.x);
          const ys = zoneDevices.map(device => device.location.y);
          const xMin = xs.length ? Math.min(...xs) : 0;
          const xMax = xs.length ? Math.max(...xs) : 100;
          const yMin = ys.length ? Math.min(...ys) : 0;
          const yMax = ys.length ? Math.max(...ys) : 100;

          return (
            <div
              key={zone.zone_id}
              className="rounded-[24px] border border-white/10 bg-slate-950/35 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-semibold text-white">{zone.label}</p>
                  <p className="text-sm text-slate-400">{zone.floor}</p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses[zone.status]}`}
                >
                  {humanizeStatus(zone.status)}
                </span>
              </div>

              <div className="relative mt-4 h-44 rounded-[20px] border border-white/10 bg-slate-900/70">
                <div className="absolute inset-0 rounded-[20px] bg-[radial-gradient(circle_at_top_left,rgba(143,218,245,0.08),transparent_42%)]" />
                {zoneDevices.map(device => {
                  const left = normalizePosition(
                    device.location.x,
                    xMin,
                    xMax,
                    16,
                    84
                  );
                  const top = normalizePosition(
                    device.location.y,
                    yMin,
                    yMax,
                    18,
                    82
                  );

                  return (
                    <div
                      key={device.asset_id}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${left}%`, top: `${top}%` }}
                    >
                      <div
                        className={`h-4 w-4 rounded-full shadow-[0_0_16px_currentColor] ${statusClasses[device.status]}`}
                      />
                      <div className="mt-2 w-24 -translate-x-10 text-center text-[11px] text-slate-300">
                        {device.device_type}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                <div className="rounded-2xl bg-white/5 px-3 py-2 text-slate-300">
                  {zone.device_count} assets
                </div>
                <div className="rounded-2xl bg-white/5 px-3 py-2 text-mint">
                  {zone.healthy_count} healthy
                </div>
                <div className="rounded-2xl bg-white/5 px-3 py-2 text-coral">
                  {zone.critical_count} critical
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

