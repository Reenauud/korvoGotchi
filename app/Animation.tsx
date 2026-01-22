import { useRef } from "react";
import { SpritesMethods } from "react-native-sprites";

export const spriteRef = useRef<SpritesMethods>(null);


const Animation = (state: string) => {



  spriteRef.current?.stop()

  spriteRef.current?.play({
    type: state,
    fps: 2,
    loop: true,
    resetAfterFinish: true,


  });

}
export default Animation 