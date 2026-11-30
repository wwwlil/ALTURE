import type {Metadata} from "next";
export const metadata:Metadata={title:'Patient portal preview | ALTURE',description:'Explore a fictional patient dashboard.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <>{children}</>}
