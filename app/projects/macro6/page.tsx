import Image from "next/image";
import assembly from "@/public/macropad/Macro6-B1-Assembled.png";
import board from "@/public/macro6.png";
import schematic from "@/public/macro6-schematic.png";
import { PcbProject } from "../pcb-project";

const title = "Macro6 Trading Macropad PCB";
export const metadata = { title: `${title} | Jason Deng` };

export default function Macro6Page() {
  return (
    <PcbProject
      title={title}
      summary="I designed Macro6 to put six trading shortcuts within reach of one hand. The top row is for buy, limit and sell orders, and the bottom row is for stop-limit, take-profit and cancel."
      board={assembly}
      schematic={schematic}
    >
      <Image
        src={board}
        alt="Macro6 PCB with six switch footprints, rotary encoder and arm switch"
        className="h-auto w-full rounded-xl"
        sizes="(max-width: 720px) 100vw, 656px"
      />
      <p>
        Each hot-swappable key connects to its own input on the STM32F072.
        A rotary encoder lets me adjust values and press to confirm. A separate
        slide switch gives the firmware a physical input for arming the pad.
      </p>
      <p>
        USB-C carries power and data over a single cable. The AP2112K regulator
        steps 5 V down to 3.3 V for the controller and the I2C OLED display.
        I routed the USB data pair over a continuous ground plane on the
        four-layer board to target 90 Ω differential impedance.
      </p>
    </PcbProject>
  );
}
