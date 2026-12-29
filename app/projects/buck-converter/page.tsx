import board from "@/public/buck-converter.png";
import schematic from "@/public/buck-schematic.png";
import { PcbProject } from "../pcb-project";

const title = "Buck Converter PCB";
export const metadata = { title: `${title} | Jason Deng` };

export default function BuckConverterPage() {
  return (
    <PcbProject
      title={title}
      summary="This board uses a TPS5430DDA buck converter to step down the supply at J1. The schematic labels the output at J2 as +5 V."
      board={board}
      schematic={schematic}
    >
      <p>
        The switching output of U1 feeds inductor L1. When the switch turns
        off, diode D1 provides a path for the inductor current. L1 and the
        220 µF capacitor C4 smooth the output.
      </p>
      <p>
        Resistors R1 and R2 form a voltage divider between the output and
        ground. Their midpoint feeds a fraction of the output voltage back
        to the VSENSE pin on U1.
      </p>
    </PcbProject>
  );
}
