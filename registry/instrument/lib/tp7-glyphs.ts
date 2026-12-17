// TP-7 pixel icons, extracted from "TP-7 UI Kit" by Anton Stallbörger
// (Figma Community, CC BY 4.0, https://www.figma.com/community/file/1323746433714424292).
// Each glyph is [width, height, rows]: rows are hex bitmaps separated by ".", one cell per bit, MSB first.
// The kit's display alphabets are not used: text is set in Departure Mono.
// The kit recreates the interface of teenage engineering's TP-7. See DESIGN.md before publishing.

export type Glyph = readonly [number, number, string];

export const icons = {
  hashtag: [5, 7, "50.50.f8.50.f8.50.50"],
  pair: [11, 7, "3b8.444.8a2.8a2.8a2.444.3b8"],
  circle: [7, 7, "38.44.82.82.82.44.38"],
  voicemail: [15, 7, "3838.4444.8282.8282.8282.4444.3ff8"],
  bluetooth: [6, 11, "20.30.28.24.a8.70.28.64.a8.30.20"],
  device: [9, 15, "ff8.f88.f88.ff8.ff8.ff8.ff8.ff8.ff8.db8.ff8.db8.000.030.030"],
  question: [11, 14, "3f8.7fc.e0e.c06.c06.00e.03c.070.060.060.000.000.060.060"],
  play: [22, 12, "c00000.f00000.fc0000.ff0000.ffc018.fff03c.fff03c.ffc018.ff0000.fc0000.f00000.c00000"],
  arrow: [24, 10, "000300.000380.0003c0.0003e0.0003f0.0003f8.0003fc.0003fe.ffffff.ffffff"],
  percentage: [5, 5, "c8.d0.20.58.98"],
  bolt: [4, 5, "2.4.f.2.4"],
  "paren-b": [13, 7, "4f10.8888.8888.8f08.8888.8888.4f10"],
  check: [17, 12, "00018.00038.00070.000e0.001c0.40380.e0700.70e00.39c00.1f800.0f000.06000"],
  cross: [15, 15, "4004.a00a.5014.2828.1450.0aa0.0540.0280.0540.0aa0.1450.2828.5014.a00a.4004"],
  tracks: [33, 19, "3801c00e0.fe07f03f8.000000000.3801c00e0.000000000.000000000.3801c00e0.000000000.000000000.3801c00e0.000000000.000000000.3801c00e0.000000000.000000000.3801c00e0.000000000.000000000.3801c00e0"],
  "trim-start": [16, 13, "4002.0000.4002.0000.4002.0000.e007.0000.4002.0000.4002.0000.4002"],
  plus: [10, 10, "0c0.0c0.0c0.0c0.ffc.ffc.0c0.0c0.0c0.0c0"],
  minus: [10, 2, "ffc.ffc"],
  speaker: [15, 15, "000e.001e.003e.007e.fcfe.fcfe.fffe.fffe.fffe.fcfe.fcfe.007e.003e.001e.000e"],
  mic: [6, 15, "30.30.30.30.fc.fc.fc.fc.fc.fc.fc.fc.00.78.78"],
  pen: [6, 13, "fc.78.78.78.78.78.00.78.78.00.78.78.30"],
  "edit-down": [15, 13, "f800.7000.7018.7018.7018.7018.0018.7018.707e.003c.7018.7000.2000"],
  "edit-up": [15, 13, "f800.7000.7000.7018.703c.707e.0018.7018.7018.0018.7018.7018.2000"],
  "trim-end": [16, 13, "e002.0000.4002.0000.4002.0000.4002.0000.4002.0000.4002.0000.4007"],
  mixer: [11, 15, "ffe.802.8e2.912.a0a.a4a.a0a.912.8e2.a0a.802.fea.92a.922.ffe"],
  headphones: [13, 12, "0f80.3060.4010.4010.8008.8008.18c0.58d0.58d0.58d0.58d0.18c0"],
  headset: [13, 16, "0f80.3060.4010.4010.8008.8008.18c0.58d0.58d0.58d0.58d0.18c8.0008.0510.02e0.0500"],
} as const satisfies Record<string, Glyph>;

export const settings = {
  jacks: [19, 19, "7fffc.fc0fe.fc0fe.fe1fe.fe1fe.fe1fe.fe1fe.fe1fe.fe1fe.ffffe.fe1fe.fe1fe.fe1fe.ffffe.fe1fe.fe1fe.fe1fe.ff3fe.7fffc"],
  disk: [19, 19, "7fffc.ffffe.ffffe.ffffe.fe0fe.fc07e.f803e.f001e.f001e.f041e.f001e.f001e.f803e.fc07e.fe0fe.ffffe.ffffe.ffffe.7fffc"],
  spk: [19, 19, "7fffc.ffffe.fffc6.fff86.fff06.ffe06.c0c06.c0c06.c0006.c0006.c0006.c0c06.c0c06.ffe06.fff06.fff86.fffc6.ffffe.7fffc"],
  ver: [19, 19, "7fffc.ffffe.ffffe.e4926.e4926.ffffe.c0006.c2186.c2246.c2246.c2246.c2986.c0006.ffffe.e4926.e4926.ffffe.ffffe.7fffc"],
  ble: [19, 19, "7fffc.ffffe.ff7fe.ff3fe.ff5fe.ff6fe.fb77e.fd6fe.fe5fe.ff3fe.fe5fe.fd6fe.fb77e.ff6fe.ff5fe.ff3fe.ff7fe.ffffe.7fffc"],
  edit: [19, 19, "7fffc.ffffe.ffffe.ffffe.ffffe.fe0fe.fc07e.f803e.f803e.f803e.f803e.f803e.fc07e.fe0fe.ffffe.ffffe.ffffe.ffffe.7fffc"],
  name: [19, 19, "7fffc.ffffe.ffffe.ffffe.ffffe.80406.80402.f3cf2.f3cf2.f3c02.f3c06.f3cfe.f3cfe.f3cfe.f3cfe.ffffe.ffffe.ffffe.7fffc"],
  sfx: [19, 19, "7fffc.ffffe.ffbfe.ffdfe.ffcfe.fde7e.fef3e.ee7be.e739e.e7b9e.e7b9e.ef3be.fe73e.fee7e.fdcfe.ffdfe.ffbfe.ffffe.7fffc"],
  reset: [19, 19, "7fffc.ffffe.f001e.f7fde.f71de.f6ede.f5f5e.f5b5e.f5f5e.f6ede.f71de.f5f5e.f7fde.f015e.f6d5e.f6dde.f001e.ffffe.7fffc"],
  date: [19, 19, "7fffc.ffffe.ffffe.e1fe6.c0fc6.8c786.9e706.9e626.fc466.f88e6.f19e6.e3802.c7802.8ffe6.807e6.807e6.ffffe.ffffe.7fffc"],
  play: [19, 19, "7fffc.ffffe.ffffe.f3ffe.f0ffe.f03fe.f00fe.f003e.f000e.f000e.f003e.f00fe.f03fe.f0ffe.f3ffe.ffffe.ffffe.ffffe.7fffc"],
  time: [19, 19, "7fffc.fe0fe.f843e.e040e.e040e.c0406.c0406.80402.80402.80e02.80602.80102.c0086.c0006.e000e.e000e.f803e.fe0fe.7fffc"],
  leds: [19, 19, "7fffc.ffffe.ffffe.feefe.feefe.ffffe.feefe.feefe.ffffe.feefe.feefe.ffffe.feefe.feefe.feefe.feefe.feefe.ffffe.7fffc"],
  batt: [19, 19, "7fffc.ffffe.ffffe.ffffe.ffffe.ffffe.c000e.c0fee.c0fe6.c0fe6.c0fe6.c0fee.c000e.ffffe.ffffe.ffffe.ffffe.ffffe.7fffc"],
} as const satisfies Record<string, Glyph>;

export const playback = {
  "speed-minus-50": [63, 9, "86db6db6cdb6db6c.86db6db6cdb6db6c.86db6db6cdb6db6c.8fff7ffedffefffc.bfff7ffedffefffc.fffffffedffffffa.8ffffffedffffff0.fffffffedffffffa.ffffffffdffffffe"],
  "speed-0": [63, 9, "b6db6db44db6db6c.b6db6db44db6db6c.b6db6db44db6db6c.bfff7ffc5ffefffc.bfff7ffedffefffc.fffffffedffffffa.8ffffffedffffff0.fffffffedffffffa.ffffffffdffffffe"],
  "speed-plus-200": [63, 9, "b6db6db6cdb6db60.b6db6db6cdb6db60.b6db6db6cdb6db60.bfff7ffedffefff0.bfff7ffedffefffc.fffffffedffffffa.8ffffffedffffff0.fffffffedffffffa.ffffffffdffffffe"],
} as const satisfies Record<string, Glyph>;

export type IconName = keyof typeof icons | keyof typeof settings | keyof typeof playback;
