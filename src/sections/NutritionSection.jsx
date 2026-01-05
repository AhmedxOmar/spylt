import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import SplitText from "gsap/SplitText"
import { useState, useEffect } from "react"
import { useMediaQuery } from "react-responsive"
import { nutrientLists } from "../constants"

const NutritionSection = () => {

    const isMobile = useMediaQuery({
        query: "(max-width: 768px)",
    })

    const [list, setList] = useState(nutrientLists);

    useEffect(() => {
      if(isMobile){
        setList(nutrientLists.slice(0,3))
      } else{
        setList(nutrientLists)
      }
    
      
    }, [isMobile])


    useGSAP(()=>{
        const msgSplit = SplitText.create(".nutrition-title",{
            type: "chars"
        })


        const paragraphSplit = SplitText.create(".nutrition-section p",{
            type: "words, lines",
            linesClass: "paragraph-line"
        })

        const contentTl = gsap.timeline({
            scrollTrigger:{
                trigger: ".nutrition-section",
                start: "top center",
            }
        })
        
        contentTl.from(msgSplit.chars,{
            yPercent: 100,
            stagger: 0.02,
            ease: "power1.out",
        }).from(paragraphSplit.words,{
            yPercent: 300,
            stagger: 0.01,
            rotate: 3,
            duration: 1,
            ease: "power1.inOut",
        })

        const headingTl = gsap.timeline({
            scrollTrigger:{
                trigger: ".nutrition-section",
                start: "25% 80%",
                toggleActions: "play none none reset",
            }
        })
        headingTl.to(".nutrition-text-scroll",{
            duration: 1,
            opacity: 1,
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            ease: "power1.out",
        })
        
    })
    
  return (
    <section className="nutrition-section">
        <img src="/images/slider-dip.png" alt="" className="object-cover w-full" />

        <img src="/images/big-img.png" alt="" className="big-img" />
        <div className="flex md:flex-row flex-col justify-between md:px-10 px-5 mt-14 md:mt-0">
        <div className="relative inline-block md:translate-y-20">
          <div className="general-title relative flex flex-col justify-center items-center gap-24">
            <div className="overflow-hidden place-self-start">
              <h1 className="nutrition-title">It still does</h1>
            </div>
            <div
              style={{
                clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
              }}
              className="nutrition-text-scroll place-self-start"
            >
              <div className="bg-yellow-brown pb-5 md:pt-0 pt-3 md:px-5 px-3">
                <h2 className="text-milk-yellow">Body Good</h2>
              </div>
            </div>
          </div>
        </div>
            <div className="flex md:justify-center items-center translate-y-5 md:px-10 px-5">
                <div className="md:max-w-xs max-w-md md:text-right text-balance font-paragraph">
                    <p className="text-lg">Milk contains a wide array of nutrients, including vitamins, minerals, and protien, and this is lactose free</p>
                </div>
            </div>

            <div className="nutrition-box md:place-self-center!">
                <div className="list-wrapper">
                    {
                        list.map((nutrient, index)=>(
                        <div key={index} className="relative flex-1 col-center font-paragraph">
                            <div>
                            <p className="md:text-lg">{nutrient.label}</p>
                            <p className="text-sm">up to</p>
                            <p className="font-sans text-2xl md:text-4xl tracking-tighter font-bold">{nutrient.amount}</p>
                            </div>
                            {
                                index !== list.length - 1  &&(
                                    <div className="spacer-border" />
                                )
                            }
                        </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </section>
  )
}

export default NutritionSection