import * as T from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

export function gearViewer(host: HTMLElement, ready: () => void) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" })
  const canvas = renderer.domElement
  host.appendChild(canvas)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = T.SRGBColorSpace
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-3,3,3,-3,.1,80)
  camera.position.set(0, .85, 14)
  camera.lookAt(0, 0, 0)
  scene.add(new T.HemisphereLight(0xfffaff,0x64587a,1.3))
  function light(color: number, x: number, y: number, z: number, intensity: number) {
    const source = new T.DirectionalLight(color, intensity)
    source.position.set(x,y,z)
    scene.add(source)
  }
  light(0xfff6f1, 4,6,5, 2.8)
  light(0xba9aff, -5,1,-1, 6)
  light(0xcfe8ff, 1,4,-5, 5)
  function material(color: number, metalness = .28, roughness = .5) {
    return new T.MeshStandardMaterial({ color, metalness, roughness })
  }
  const dark = material(0x28272d)
  const rubber = material(0x121216,.03,.77)
  const black = material(0x08070b)
  const rim = material(0x62616a,.66,.28)
  const body = material(0x434149,.43,.38)
  const red = material(0xe73034,.12,.43)
  const white = material(0xeeeeef,.03)
  const glass = material(0x192442,.35,.15)
  const led = new T.MeshBasicMaterial({color:0x9cffbe})
  const textures: T.Texture[] = []
  function group(parent: T.Object3D, x=0, y=0, z=0) {
    const g=new T.Group()
    parent.add(g)
    g.position.set(x,y,z)
    return g
  }
  function part(parent:T.Object3D, shape:T.BufferGeometry, mat:T.Material, x:number,y:number,z:number) {
    const mesh=new T.Mesh(shape,mat)
    parent.add(mesh)
    mesh.position.set(x,y,z)
    return mesh
  }
  function box(parent:T.Object3D, mat:T.Material, w:number,h:number,d:number,x:number,y:number,z:number, r=.035){
    return part(parent,new RoundedBoxGeometry(w,h,d,3,r),mat,x,y,z)
  }
  function cylinder(parent:T.Object3D, mat:T.Material, r:number,d:number,x:number,y:number,z:number,axis="z") {
    const mesh=part(parent,new T.CylinderGeometry(r,r,d,64),mat,x,y,z)
    if(axis==="z")mesh.rotation.x=Math.PI/2
    if(axis==="x")mesh.rotation.z=Math.PI/2
    return mesh
  }
  function print(parent:T.Object3D, text:string, width:number,x:number,y:number,z:number) {
    const c=document.createElement("canvas")
    c.width=512;c.height=128
    const ctx=c.getContext("2d")!
    ctx.fillStyle="#eceaf1"
    ctx.textAlign="center";ctx.textBaseline="middle"
    ctx.font="bold 92px Arial";ctx.fillText(text,256,68,494)
    const map=new T.CanvasTexture(c)
    textures.push(map)
    part(parent,new T.PlaneGeometry(width,width/4),new T.MeshBasicMaterial({map,transparent:true}),x,y,z)
  }
  function lens(parent:T.Object3D, size:number,x:number,y:number,z:number) {
    const g=group(parent,x,y,z)
    g.scale.setScalar(size)
    for (const [i,mat] of [rim,black,dark,black,body,black,glass,black,glass].entries())
      cylinder(g,mat,1-i*.085,.13,0,0,i*.022)
    const shine=part(g,new T.SphereGeometry(.137,20,12),new T.MeshBasicMaterial({color:0xa9d1ff}),-.16,.19,.23)
    shine.scale.set(1,.37,.09);shine.rotation.z=.6
  }
  const root=group(scene)
  const pocket=group(root)
  box(pocket,body,1.2,3.98,.95,0,-.8,0,.24)
  box(pocket,dark,1.21,.96,.96,0,-2.36,0,.22)
  box(pocket,black,.44,.12,.08,0,-2.66,.443)
  box(pocket,dark,.38,.07,.07,0,-2.66,.46)
  print(pocket,"OSMO",.67,0,-2.16,.495)
  cylinder(pocket,black,.21,.08,-.28,-1.47,.49)
  cylinder(pocket,rubber,.16,.15,-.28,-1.47,.55)
  cylinder(pocket,rim,.117,.05,-.28,-1.47,.63)
  cylinder(pocket,red,.2,.08,.28,-1.47,.49)
  cylinder(pocket,dark,.156,.085,.28,-1.47,.50)
  cylinder(pocket,led,.036,.03,.45,-1.11,.48)
  for(let i=0;i<5;i++)cylinder(pocket,black,.029,.035,.59,-1.32,-.17+i*.085,"x")
  const display=group(pocket,0,-.035,.52)
  box(display,black,1.96,1.18,.19,0,0,0,.095)
  const screen=box(display,dark,1.8,1.025,.035,0,0,.098,.014)
  const map=new T.TextureLoader().load("/gen-z/zein-ensar.webp",()=>{if(!disposed)render()})
  textures.push(map)
  map.colorSpace=T.SRGBColorSpace
  map.repeat.set(1,.46);map.offset.y=.385
  screen.material=new T.MeshBasicMaterial({map})
  cylinder(display,red,.037,.018,-.78,.41,.13)
  print(display,"4K  60",.34,.64,-.39,.127)
  cylinder(pocket,black,.45,.16,0,1.195,0,"y")
  cylinder(pocket,body,.42,.26,0,1.36,0,"y")
  const gimbal=group(pocket,0,1.47,0)
  box(gimbal,dark,.9,.21,.5,-.22,.04,0,.10)
  box(gimbal,body,.23,.91,.49,-.55,.47,0,.1)
  cylinder(gimbal,dark,.31,.3,-.56,.81,0,"x")
  cylinder(gimbal,rim,.20,.02,-.72,.81,0,"x")
  box(gimbal,dark,.95,.94,.87,.05,.81,0,.23)
  box(gimbal,black,.84,.83,.17,.05,.81,.41,.08)
  lens(gimbal,.357,.05,.81,.52)
  pocket.rotation.z=-.16

  const sony=group(root,0,-.08,-.28)
  box(sony,dark,4.1,2.44,1.26,0,0,0,.21)
  box(sony,rubber,1.03,2.49,1.95,-1.66,-.05,.34,.29)
  box(sony,body,1.5,.9,1.32,0,1.28,-.06,.22)
  box(sony,black,.92,.16,.69,0,1.77,-.15)
  print(sony,"SONY",1.14,0,1.42,.619)
  print(sony,"α 7 III",.91,1.39,.81,.64)
  for(const x of [-1.4,1.43]){
    cylinder(sony,rubber,.4,.29,x,1.29,-.1,"y")
    cylinder(sony,rim,.35,.02,x,1.44,-.1,"y")
    cylinder(sony,dark,.3,.03,x,1.45,-.1,"y")
    for(let i=0;i<24;i++) {
      const t=i*Math.PI/12
      cylinder(sony,dark,.024,.20,x+Math.cos(t)*.4,1.29,-.1+Math.sin(t)*.4,"y")
    }
  }
  cylinder(sony,rim,.23,.09,-1.65,1.18,.82,"y")
  const barrel=group(sony,.05,-.08,0)
  cylinder(barrel,material(0xcf6127),1.09,.18,0,0,.69)
  cylinder(barrel,black,1.03,1.73,0,0,1.6)
  for(let i=0;i<78;i++){
    const a=2*Math.PI*i/78
    cylinder(barrel,dark,.026,1.1,1.028*Math.cos(a),1.028*Math.sin(a),1.63)
  }
  cylinder(barrel,body,1.043,.05,0,0,2.25)
  lens(barrel,1.035,0,0,2.48)
  sony.rotation.z=.06
  const audio=group(root)
  for(let i=0;i<4;i++) {
    const mic=group(audio,(i%2-.5)*2.12,(Math.floor(i/2)-.5)*2.25,0)
    mic.rotation.z=.16*(i%2?-1:1)
    box(mic,rubber,1.77,1.58,.7,0,0,0,.24)
    box(mic,body,1.65,1.48,.14,0,0,.33,.13)
    box(mic,black,1.53,1.36,.1,0,0,.391,.12)
    box(mic,dark,1.29,1.47,.19,0,0,-.38,.08)
    print(mic,"DJI",1.1,0,0,.45)
    cylinder(mic,led,.043,.035,-.52,.47,.449)
    cylinder(mic,red,.118,.10,.879,-.14,0,"x")
    for(let j=0;j<12;j++)box(mic,black,.044,.08,.29,-.54+j*.097,.764,0,.015)
  }
  const devices=[pocket,sony,audio]
  let disposed=false
  function render(){renderer.render(scene,camera)}
  function set(index:number,angle:number,vertical:boolean){
    devices.forEach((g,i)=>{g.visible=i===index})
    root.rotation.y=angle
    root.rotation.x=.075
    display.rotation.z=vertical?Math.PI/2:0
    gimbal.rotation.y=-angle*.6
    render()
  }
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if (!w || !h) return
    const half=3.35
    camera.left=-half*Math.max(1,w/h);camera.right=-camera.left
    camera.top=half*Math.max(1,h/w);camera.bottom=-camera.top
    camera.updateProjectionMatrix()
    renderer.setSize(w,h)
    render()
  }
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  resize();set(0,-.48,false);ready()
  return {set,dispose(){
    disposed=true;observer.disconnect()
    scene.traverse(node=>{if(node instanceof T.Mesh){node.geometry.dispose();node.material.dispose()}})
    textures.forEach(texture=>texture.dispose())
    canvas.remove();renderer.dispose()
  }}
}
