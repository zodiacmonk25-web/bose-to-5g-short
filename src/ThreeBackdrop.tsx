import React, {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {useCurrentFrame} from 'remotion';
export const ThreeBackdrop: React.FC<{scene:number}> = ({scene}) => {
 const host=useRef<HTMLDivElement>(null); const frame=useCurrentFrame();
 const resources=useRef<{renderer:THREE.WebGLRenderer;group:THREE.Group;camera:THREE.PerspectiveCamera}|null>(null);
 useEffect(()=>{if(!host.current)return; const w=540,h=960; const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true}); renderer.setPixelRatio(1);renderer.setSize(w,h,false);renderer.setClearColor(0x000000,0);host.current.replaceChildren(renderer.domElement);
 const camera=new THREE.PerspectiveCamera(42,w/h,0.1,100);camera.position.set(0,0,12);const world=new THREE.Scene();const group=new THREE.Group();world.add(group);const color=scene===0?0xffd43b:scene>=5?0x35d8ff:0xe8a85b;
 for(let i=0;i<24;i++){const geo=new THREE.SphereGeometry(scene>=5?0.08:0.045,12,10);const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.38});const dot=new THREE.Mesh(geo,mat);dot.position.set(Math.sin(i*2.41)*4.6,Math.cos(i*1.73)*8.1,-1-(i%5)*0.4);group.add(dot);}
 resources.current={renderer,group,camera};return()=>{group.traverse(o=>{const m=o as THREE.Mesh;m.geometry?.dispose();if(Array.isArray(m.material))m.material.forEach(x=>x.dispose());else m.material?.dispose();});renderer.dispose();resources.current=null;};},[scene]);
 useEffect(()=>{const r=resources.current;if(!r)return;const t=frame/60;r.group.rotation.z=t*0.035*(scene%2?-1:1);r.group.children.forEach((obj,i)=>{obj.position.x=Math.sin(i*2.41)*4.6+Math.sin(t*0.8+i)*0.16;obj.position.y=Math.cos(i*1.73)*8.1+Math.cos(t*0.65+i*2)*0.12;});r.renderer.render(r.group.parent as THREE.Scene,r.camera);},[frame,scene]);
 return <div ref={host} style={{position:'absolute',inset:0,display:'flex',justifyContent:'center',alignItems:'center',opacity:0.75,pointerEvents:'none'}}/>;
};