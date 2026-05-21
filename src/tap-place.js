// Component that places cacti where the ground is clicked

export const tapPlaceComponent = {
  schema: {
    min: {default: 6},
    max: {default: 10},
  },
  init() {
    const ground = document.getElementById('ground')
    this.prompt = document.getElementById('promptText')
    const model = document.getElementById('anyModel')

    ground.addEventListener('click', (event) => {
      // Dismiss the prompt text.
      this.prompt.style.display = 'none'
      
      // Create new entity for the new object
      

      // The raycaster gives a location of the touch in the scene
      const touchPoint = event.detail.intersection.point
      model.setAttribute('position', touchPoint)

      // const randomYRotation = Math.random() * 360
      // newElement.setAttribute('rotation', `0 ${randomYRotation} 0`)

      // const randomScale = Math.floor(Math.random() * (Math.floor(this.data.max) - Math.ceil(this.data.min)) + Math.ceil(this.data.min))

      // model.setAttribute('visible', 'false')
      // newElement.setAttribute('scale', '0.0001 0.0001 0.0001')

      model.setAttribute('shadow', {
        receive: false,
      })

      

      model.addEventListener('model-loaded', () => {
        // console.log(model.getObject3D('mesh').animations);
        // Once the model is loaded, we are ready to show it popping in using an animation
        // model.setAttribute('visible', 'true')
        // newElement.setAttribute('animation', {
        //   property: 'scale',
        //   to: `${randomScale} ${randomScale} ${randomScale}`,
        //   easing: 'easeOutElastic',
        //   dur: 800,
        // })
        // model.setAttribute('animation-mixer', 'clip: *;')
      })
    })
  },
}
