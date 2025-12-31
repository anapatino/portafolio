import React from "react";

const WaveDivider = ({
  fillColor = "#D8D8D8",
  height = "h-20",
  waves = 4,
}: {
  fillColor?: string;
  height?: string;
  waves?: number;
}) => {
  const fillStyle = { fill: fillColor };

  // Generate wave path based on number of waves
  const generateWavePath = (waveCount: number) => {
    const totalWidth = 1200;
    const waveWidth = totalWidth / waveCount;
    const baseline = 60;
    const amplitude = 30; // controla altura de la cresta
    let d = `M0,${baseline} `;
    // Primera onda explícita
    d += `Q${waveWidth / 2},${baseline - amplitude} ${waveWidth},${baseline} `;
    // Resto usando T para mantener suavidad y simetría
    for (let i = 1; i < waveCount; i++) {
      const endX = (i + 1) * waveWidth;
      d += `T${endX},${baseline} `;
    }
    d += `L${totalWidth},100 L0,100 Z`;
    return d;
  };

  const wavePath = generateWavePath(waves);

  return (
    <div className=' w-full overflow-hidden leading-none'>
      <svg
        viewBox='0 0 1200 100'
        preserveAspectRatio='none'
        className={`relative block w-full ${height}`}
      >
        <path d={wavePath} style={fillStyle} />
      </svg>
    </div>
  );
};

export default WaveDivider;
