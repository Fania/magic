console.log('three');

const _ = require('lodash')

// const cube = [
//   [8,24,10,
//    12,7,23,
//    22,11,9],
//   [15,1,26,
//    25,14,3,
//    2,27,13],
//   [19,17,6,
//    5,21,16,
//    18,4,20]
// ];

const cube = [
   8,24,10,
  12, 7,23,
  22,11, 9,
  15, 1,26,
  25,14, 3,
   2,27,13,
  19,17, 6,
   5,21,16,
  18, 4,20
];

console.log(cube);

const cubePoints = [];

// list of rows
const rows = new Array(9).fill('').map((_, i) => cube.slice(i * 3, (i + 1) * 3));
// console.log(rows);

const rows2 = _.partition(cube, c => c*3);
console.log(rows2);


// get row number
for (const r of rows) {
  console.log(r,rows.indexOf(r) % 3);
}

for (const num in cube) {
  console.log('num index', num);
  console.log('val', cube[num]);
  const col = num % 3;
  console.log('col: ', col);
  // const row = 3 & num;
  const row = num % 9;
  console.log('row: ', row);

  // if()

  //     if(num % 9 == 0){
  //       console.log('mod', num % 3);
  //       const point = new THREE.Vector3( 0, 0, 0 );
  //       console.log({[layer[num]]: point} );
  //       cubePoints.push( {[layer[num]]: point} );
  //     }
  //     if(num % 9 == 1){
  //       console.log('mod', num % 3);
  //       const point = new THREE.Vector3( 30, 0, 0 );
  //       console.log({[layer[num]]: point} );
  //       cubePoints.push( {[layer[num]]: point} );
  //       // cubePoints.push( new THREE.Vector3( layer[num + 1], 0, 0 ) );
  //     }
  //     if(num % 9 == 2){
  //       console.log('mod', num % 3);
  //       const point = new THREE.Vector3( 60, 0, 0 );
  //       console.log({[layer[num]]: point} );
  //       cubePoints.push( {[layer[num]]: point} );
  //       // cubePoints.push( new THREE.Vector3( layer[num + 2], 0, 0 ) );
  //     }
    
}
console.log(cubePoints);
// for (const layer of cube) {
//   const depth = cube.indexOf(layer);
//   console.log('depth: ', depth);
//   for (const num in layer) {
//     console.log('item',num);
//     console.log('mod', num % 6);
//     if(depth == 0) {
//       if(num % 3 == 0){
//         console.log('mod', num % 3);
//         const point = new THREE.Vector3( 0, 0, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//       if(num % 3 == 1){
//         console.log('mod', num % 3);
//         const point = new THREE.Vector3( 30, 0, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//         // cubePoints.push( new THREE.Vector3( layer[num + 1], 0, 0 ) );
//       }
//       if(num % 3 == 2){
//         console.log('mod', num % 3);
//         const point = new THREE.Vector3( 60, 0, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//         // cubePoints.push( new THREE.Vector3( layer[num + 2], 0, 0 ) );
//       }
//     }
//     if(depth == 1) {
//       if(num % 3 == 0){
//         const point = new THREE.Vector3( 30, 30, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//       if(num % 3 == 1){
//         const point = new THREE.Vector3( 30, 30, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//       if(num % 3 == 2){
//         const point = new THREE.Vector3( 30, 30, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//     }
//     if(depth == 2) {
//       if(num % 3 == 0){
//         const point = new THREE.Vector3( 60, 0, 0 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//       if(num % 3 == 1){
//         const point = new THREE.Vector3( 60, 0, 30 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//       if(num % 3 == 2){
//         const point = new THREE.Vector3( 60, 0, 60 );
//         console.log({[layer[num]]: point} );
//         cubePoints.push( {[layer[num]]: point} );
//       }
//     }
//   }
// }
// console.log(cubePoints);




import * as THREE from "../node_modules/three/build/three.module.js";

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const camera = new THREE.PerspectiveCamera( 45, window.innerWidth / window.innerHeight, 1, 500 );
// new PerspectiveCamera( fov : number, aspect : number, near : number, far : number )

camera.position.set( 0, 0, 100 );
camera.lookAt( 0, 0, 0 );

const scene = new THREE.Scene();


const material = new THREE.LineBasicMaterial( { color: 0x0000ff } );


const points = [];
points.push( new THREE.Vector3( - 10, 0, 0 ) );
points.push( new THREE.Vector3( 0, 10, 0 ) );
points.push( new THREE.Vector3( 10, 0, 0 ) );

const geometry = new THREE.BufferGeometry().setFromPoints( points );
// geometry.setAttribute( 'position', new THREE.BufferAttribute( vertices, 3 ) );

const line = new THREE.Line( geometry, material );

scene.add( line );
// renderer.render( scene, camera );








// // quadCurve
// const path = new THREE.Path();
// path.lineTo( 0, 0.8 );
// path.quadraticCurveTo( 0, 1, 0.2, 1 );
// path.lineTo( 1, 1 );
// const points2 = path.getPoints();
// const geometry2 = new THREE.BufferGeometry().setFromPoints( points2 );
// const material2 = new THREE.LineBasicMaterial( { color: 0xffffff } );
// const line2 = new THREE.Line( geometry2, material2 );
// scene.add( line2 );


renderer.render( scene, camera );