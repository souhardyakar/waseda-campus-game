import Phaser from 'phaser'

export default class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene')
  }

  create() {
    this.player = this.add.rectangle(400, 300, 32, 32, 0x8b0029)
    this.physics.add.existing(this.player)
    this.player.body.setCollideWorldBounds(true)
    this.cursors = this.input.keyboard.createCursorKeys()
  }

  update() {
    const speed = 160
    const body = this.player.body
    body.setVelocity(0)

    if (this.cursors.left.isDown) body.setVelocityX(-speed)
    else if (this.cursors.right.isDown) body.setVelocityX(speed)

    if (this.cursors.up.isDown) body.setVelocityY(-speed)
    else if (this.cursors.down.isDown) body.setVelocityY(speed)
  }
}