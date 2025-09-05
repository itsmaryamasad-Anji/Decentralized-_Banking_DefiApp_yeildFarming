import React, { Component } from "react";
import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

class ParticleSettings extends Component {
  async particlesInit(engine) {
    // load the slim engine to avoid version mismatch
    await loadSlim(engine);
  }

  render() {
    return (
      <div style={{ position: "fixed", inset: 0, zIndex: -1 }}>
        <Particles
          id="tsparticles"
          init={this.particlesInit}
          options={{
            background: {
              color: { value: "#bb5186" },
            },
            fpsLimit: 60,
            interactivity: {
              events: {
                onHover: { enable: true, mode: "repulse" },
                onClick: { enable: true, mode: "push" },
              },
              modes: {
                repulse: { distance: 100, duration: 0.4 },
                push: { quantity: 4 },
              },
            },
            particles: {
              number: { value: 80, density: { enable: true, area: 800 } },
              color: { value: "#ffffff"},
              shape: { type: "circle" },
              size: { value: { min: 2, max: 5 } },
              opacity: { value: 0.6 },
              links: {
                enable: true,
                distance: 120,
                color: "#ffffff",
                opacity: 0.3,
                width: 1,
              },
              move: {
                enable: true,
                speed: 2,
                outModes: { default: "out" },
              },
            },
            detectRetina: true,
          }}
        />
      </div>
    );
  }
}

export default ParticleSettings;