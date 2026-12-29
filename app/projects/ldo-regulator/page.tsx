import board from "@/public/ldo-converter.png";
import schematic from "@/public/ldo-schematic.png";
import { PcbProject } from "../pcb-project";

const title = "LDO Regulator PCB";
export const metadata = { title: `${title} | Jason Deng` };

export default function LdoRegulatorPage() {
  return (
    <PcbProject
      title={title}
      summary="This board uses a MIC5317-3.3YM5-TR low-dropout regulator to step a 5 V supply at J1 down to 3.3 V at J2."
      board={board}
      schematic={schematic}
    >
      <p>
        The 5 V input connects to both VIN and the enable pin on U1, so the
        regulator turns on when power is applied. Both connectors share a
        common ground.
      </p>
      <p>
        A pair of 1 µF capacitors flank the regulator. C1 connects the input
        rail to ground, and C2 does the same for the 3.3 V output.
      </p>
    </PcbProject>
  );
}
