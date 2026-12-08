import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import MainScene from './MainScene'

export default function PhaserGame() {
  const containerRef = useRef(null)

  useEffect(() => {
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 800,
      height: 600,
      pixelArt: true,
      physics: { default: 'arcade' },
      scene: [MainScene],
    })

    // React StrictMode mounts twice in dev, so always clean up
    return () => game.destroy(true)
  }, [])

  return <div ref={containerRef} />
}