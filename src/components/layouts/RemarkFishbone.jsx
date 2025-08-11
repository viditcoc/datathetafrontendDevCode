import React, { useEffect } from "react";

const FishboneDiagram = ({ data }) => {
  const countMap = data.reduce((acc, { remark_id }) => {
    acc[remark_id] = (acc[remark_id] || 0) + 1;
    return acc;
  }, {});

  useEffect(() => {
    const allRemarkIds = Array
      .from(document.querySelectorAll("[id^='remark_id_']"))
      .map(el => parseInt(el.id.replace("remark_id_", ""), 10));
  
    allRemarkIds.forEach(remarkId => {
      const textNode = document.getElementById(`remark_id_${remarkId}`);
      if (!textNode) return;
  
      // 1️⃣ Remove any previously appended count-spans
      textNode.querySelectorAll('.count-span').forEach(span => span.remove());
  
      // 2️⃣ Figure out the new count
      const count = countMap[remarkId] || 0;
  
      // 3️⃣ Append a fresh tspan
      const tspans = textNode.getElementsByTagName("tspan");
      const lastTspan = tspans[tspans.length - 1];
      const countTspan = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
      countTspan.setAttribute("class", "count-span");
      countTspan.setAttribute("fontWeight", "bold");
      countTspan.setAttribute("fill", count === 0 ? "#888" : "#4255F1");
      countTspan.textContent = ` (${count})`;
      lastTspan.appendChild(countTspan);
    });
  }, [data]);
  
  return (
    <>
     <style>
        {`
          #fishBone text, 
          #fishBone tspan {
            font-size: 11px;
          }
             #fishBone .category, #fishBone .category tspan{
             font-size: 17px;
             }

             #fishBone #lowOEE tspan{
             font-size: 17px;

             }
        `}
      </style>
      
    <svg xmlns="http://www.w3.org/2000/svg" width="1078" height="525" viewBox="0 0 1078 525" fill="none" id="fishBone">
      <g id="Frame 19">
        <rect width="1078" height="525" fill="white" />
        <line id="Line 5" x1="68" y1="260.5" x2="823" y2="260.5" stroke="#FF0012" strokeWidth="3" />
        <path id="Polygon 1" d="M833 260.5L815.75 270.459L815.75 250.541L833 260.5Z" fill="#FF0012" />
        <g id="lowOEE">
            <rect id="Rectangle 1" x="832" y="214" width="198" height="96" fill="#FF0012" />
            <text id="Low Oee" fill="white" xmlSpace="preserve"letterSpacing="0em" >
                <tspan x="873" y="268.5"  fontSize="33">Low OEE</tspan>
            </text>
        </g>
        <g id="remark_category_id_1">
            <g id="Frame 1">
                <line id="Line 3" x1="231.825" y1="109.434" x2="327.825" y2="249.434" stroke="#6D6D6D" strokeWidth="2" />
                <path id="Polygon 1_2" d="M335.692 258.21L319.178 250.593L334.032 240.1L335.692 258.21Z" fill="#6D6D6D" />
            </g>
            <g id="Frame 7">
                <circle id="Ellipse 1" cx="278.5" cy="174.5" r="6.5" fill="#4255F1" />
                <line id="Line 4" x1="273" y1="175" x2="97" y2="175" stroke="#4255F1" strokeWidth="2" />
            </g>
            <g id="Frame 8">
                <circle id="Ellipse 1_2" cx="318.5" cy="235.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_2" x1="313" y1="236" x2="174" y2="236" stroke="#4255F1" strokeWidth="2" />
            </g>
            <text id="remark_id_2" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="103.321" y="151.5">Proper checks not followed </tspan>
                <tspan x="139.361" y="164.5">before process start</tspan>
            </text>
            <text id="remark_id_1" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="182.455" y="214.5">New mechanics not </tspan>
                <tspan x="248.434" y="227.5">trained</tspan>
            </text>
            <rect id="Rectangle 2" x="104" y="50" width="152" height="49" fill="#DEE3FE" />
            <text id="Manpower" fill="black" xmlSpace="preserve"   className="category" fontWeight="500" letterSpacing="0em">
                <tspan x="135.265" y="80.5185">Manpower</tspan>
            </text>
        </g>
        <g id="remark_category_id_4">
            <g id="Frame 4">
                <line id="Line 3_2" y1="-1" x2="169.753" y2="-1" transform="matrix(0.565528 -0.824729 -0.824729 -0.565528 146 414.268)" stroke="#6D6D6D" strokeWidth="2" />
                <path id="Polygon 1_3" d="M250.692 266.058L234.178 273.676L249.032 284.169L250.692 266.058Z" fill="#6D6D6D" />
            </g>
            <g id="Frame 14">
                <circle id="Ellipse 1_3" cx="229.5" cy="293.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_3" x1="224" y1="294" x2="85" y2="294" stroke="#4255F1" strokeWidth="2" />
            </g>
            <text id="remark_id_8" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="91" y="311.5">Humidity exceeding </tspan>
                <tspan x="91" y="324.5">thresholds, affecting </tspan>
                <tspan x="91" y="337.5">material property</tspan>
            </text>
            <rect id="Rectangle 5" x="51" y="414" width="152" height="49" fill="#DEE3FE" />
            <text id="Environment" fill="black" xmlSpace="preserve"   className="category" fontWeight="500" letterSpacing="0em">
                <tspan x="76.2135" y="444.519">Environment</tspan>
            </text>
        </g>
        <g id="remark_category_id_5">
            <g id="Frame 5">
                <line id="Line 3_3" y1="-1" x2="169.753" y2="-1" transform="matrix(0.565528 -0.824729 -0.824729 -0.565528 396 414.268)" stroke="#6D6D6D" strokeWidth="2" />
                <path id="Polygon 1_4" d="M500.692 266.058L484.178 273.676L499.032 284.169L500.692 266.058Z" fill="#6D6D6D" />
            </g>
            <g id="Frame 15">
                <circle id="Ellipse 1_4" cx="483.5" cy="293.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_4" x1="478" y1="294" x2="339" y2="294" stroke="#4255F1" strokeWidth="2" />
            </g>
            <g id="Frame 16">
                <circle id="Ellipse 1_5" cx="446.5" cy="343.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_5" x1="441" y1="344" x2="302" y2="344" stroke="#4255F1" strokeWidth="2" />
            </g>
            <text id="remark_id_9" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="327.1" y="310.5">Poor storage conditions </tspan>
                <tspan x="300.115" y="323.5">causing material degradation</tspan>
            </text>
            <text id="remark_id_10" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="279.515" y="366.5">Variations in raw material </tspan>
                <tspan x="298.174" y="379.5">quality from suppliers</tspan>
            </text>
            <rect id="Rectangle 6" x="292" y="414" width="152" height="49" fill="#DEE3FE" />
            <text id="Materials" fill="black" xmlSpace="preserve"   className="category" fontWeight="500" letterSpacing="0em">
                <tspan x="328.498" y="444.519">Materials</tspan>
            </text>
        </g>
        <g id="remark_category_id_6">
            <g id="Frame 6">
                <line id="Line 3_4" y1="-1" x2="169.753" y2="-1" transform="matrix(0.565528 -0.824729 -0.824729 -0.565528 646 414.268)" stroke="#6D6D6D" strokeWidth="2" />
                <path id="Polygon 1_5" d="M750.692 266.058L734.178 273.676L749.032 284.169L750.692 266.058Z" fill="#6D6D6D" />
            </g>
            <g id="Frame 17">
                <circle id="Ellipse 1_6" cx="730.5" cy="292.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_6" x1="725" y1="293" x2="582" y2="293" stroke="#4255F1" strokeWidth="2" />
            </g>
            <g id="Frame 18">
                <circle id="Ellipse 1_7" cx="695.5" cy="343.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_7" x1="690" y1="344" x2="546" y2="344" stroke="#4255F1" strokeWidth="2" />
            </g>
            <text id="remark_id_11" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="556.879" y="309.5">High rework rate indicating </tspan>
                <tspan x="602.92" y="322.5">process instability</tspan>
            </text>
            <text id="remark_id_12" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="602.797" y="366.5">Unplanned </tspan>
                <tspan x="592.248" y="379.5">maintenance</tspan>
            </text>
            <rect id="Rectangle 7" x="561" y="414" width="152" height="49" fill="#DEE3FE" />
            <text id="Measurement" fill="black" xmlSpace="preserve"   className="category" fontWeight="500" letterSpacing="0em">
                <tspan x="585" y="444.519">Measurement</tspan>
            </text>
        </g>
        <g id="remark_category_id_2">
            <g id="Frame 2">
                <line id="Line 3_5" x1="481.825" y1="109.434" x2="577.825" y2="249.434" stroke="#6D6D6D" strokeWidth="2" />
                <path id="Polygon 1_6" d="M585.692 258.21L569.178 250.593L584.032 240.1L585.692 258.21Z" fill="#6D6D6D" />
            </g>
            <g id="Frame 9">
                <circle id="Ellipse 1_8" cx="517.5" cy="161.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_8" x1="512" y1="162" x2="334" y2="162" stroke="#4255F1" strokeWidth="2" />
            </g>
            <g id="Frame 10">
                <circle id="Ellipse 1_9" cx="552.5" cy="210.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_9" x1="547" y1="211" x2="408" y2="211" stroke="#4255F1" strokeWidth="2" />
            </g>
            <text id="remark_id_4" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="342" y="140.5">Lack of standardized tasks </tspan>
                <tspan x="342" y="153.5">due to paper-based SOPs</tspan>
            </text>
            <text id="remark_id_3" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="437" y="203.5">Unreliable Data</tspan>
            </text>
            <rect id="Rectangle 3" x="334" y="50" width="152" height="49" fill="#DEE3FE" />
            <text id="Methods" fill="black" xmlSpace="preserve"   className="category" fontWeight="500" letterSpacing="0em">
                <tspan x="372.047" y="80.5185">Methods</tspan>
            </text>
        </g>
        <g id="remark_category_id_3">
            <g id="Frame 3">
                <line id="Line 3_6" x1="689.825" y1="109.434" x2="785.825" y2="249.434" stroke="#6D6D6D" strokeWidth="2" />
                <path id="Polygon 1_7" d="M793.692 258.21L777.178 250.593L792.032 240.1L793.692 258.21Z" fill="#6D6D6D" />
            </g>
            <g id="Frame 11">
                <circle id="Ellipse 1_10" cx="719.5" cy="152.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_10" x1="714" y1="153" x2="575" y2="153" stroke="#4255F1" strokeWidth="2" />
            </g>
            <g id="Frame 12">
                <circle id="Ellipse 1_11" cx="742.5" cy="187.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_11" x1="737" y1="188" x2="598" y2="188" stroke="#4255F1" strokeWidth="2" />
            </g>
            <g id="Frame 13">
                <circle id="Ellipse 1_12" cx="771.5" cy="227.5" r="6.5" fill="#4255F1" />
                <line id="Line 4_12" x1="766" y1="228" x2="627" y2="228" stroke="#4255F1" strokeWidth="2" />
            </g>
            <text id="remark_id_5" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="567.699" y="130.5">Inconsistent machine </tspan>
                <tspan x="623.709" y="143.5">calibration</tspan>
            </text>
            <text id="remark_id_6" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="639" y="179.5">Software Issue</tspan>
            </text>
            <text id="remark_id_7" fill="black" xmlSpace="preserve"    letterSpacing="0em">
                <tspan x="654" y="220.5">Equipment Failure</tspan>
            </text>
            <rect id="Rectangle 4" x="559" y="50" width="152" height="49" fill="#DEE3FE" />
            <text id="Machines" fill="black" xmlSpace="preserve"   className="category" fontWeight="500" letterSpacing="0em">
                <tspan x="594.221" y="80.5185">Machines</tspan>
            </text>
        </g>
    </g>
    </svg>
    </>
  );
};

export default FishboneDiagram;
