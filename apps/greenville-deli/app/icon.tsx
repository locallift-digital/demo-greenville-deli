import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 }; export const contentType = "image/png";
export default function Icon() { return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:"#20372c",color:"#f5f0e4",fontSize:25,fontWeight:900}}>GD</div>, size); }
