// import React, { useRef } from "react";
// import { View } from "react-native";
// import { Sprites, SpritesMethods } from "react-native-sprites";




// const Pet = () => {

//   const spriteRef = useRef<SpritesMethods>(null);

//   const animation = (state: string) => {


//     spriteRef.current?.play({
//       type: state,
//       fps: 2,
//       loop: true,
//       resetAfterFinish: true,


//       onFinish: () => {

//         console.log("oui")

//       },
//     });

//   }



//   return (
//     <View>
//       <Sprites



//         ref={spriteRef}
//         source={require("../assets/images/spriteSheet.png")}
//         columns={6}
//         rows={7}

//         animations={{
//           dead: { row: 6, startFrame: 0, endFrame: 1, },
//           sad: { row: 5, startFrame: 2, endFrame: 5 },
//           happy: { row: 4, startFrame: 1, endFrame: 5 },
//           jump: { row: 3, startFrame: 0, endFrame: 5 },
//           drink: { row: 2, startFrame: 1, endFrame: 4 },
//           eat: { row: 1, startFrame: 1, endFrame: 5 },
//           sleep: { row: 0, startFrame: 0, endFrame: 5 },

//         }}
//       />
//     </View>
//   )

// }

//   const animation = (state: string) => {


//     spriteRef.current?.play({
//       type: state,
//       fps: 2,
//       loop: true,
//       resetAfterFinish: true,


//       onFinish: () => {

//         console.log("oui")

//       },
//     });

//   }


// export default Pet