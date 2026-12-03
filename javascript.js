// Loading CSV in D3
d3.csv('data.csv').then(data => {
   // Converting specific axis to numeric
   data.forEach(d => {
       d.opening_weekend = +d.opening_weekend;
       d.worldwide_box_office = +d.worldwide_box_office
   });
   // Width and Height measurements
   const w = 900
   const h = 500
   // SVG scatterplot
   const svg = d3.select("#scatterplot")
       .append("svg")
       .attr("width", w)
       .attr("height", h)
   // X-Axis Scaling
   const xScale = d3.scaleLinear()
       .domain([0,d3.max(data, d => d.production_budget)])
       .nice()
       .range([100, 790]);
   // Y-Axis Scaling
   const yScale = d3.scaleLinear()
       .domain([0,d3.max(data, d => d.worldwide_box_office)])
       .nice()
       .range([450, 10]);
   // X-Axis
   svg.append("g")
       .attr("transform", `translate(0,450)`)
       .call(d3.axisBottom(xScale)); 
   // Y-Axis
   svg.append("g")
       .attr("transform", `translate(100,0)`)
       .call(d3.axisLeft(yScale));
   // X-Axis Labels
   svg.append("text")
       .attr("x", 450)
       .attr("y", 490)
       .attr("text-anchor", "middle")
       .text("Production Budget ($)");
   // Y-Axis Labels
   svg.append("text")
       .attr("transform", "rotate(270)")
       .attr("x", -250)
       .attr("y", 20)
       .attr("text-anchor", "middle")
       .text("Worldwide Box Office ($)");
   // Tooltip
   const tooltip = d3.select("body")
       .append("div")
       .attr("class", "tooltip")
   // Format Commas
   const formatComma = d3.format(",");
   // Phase Color as part of legend
   const colorPhase = d3.scaleOrdinal()
       .domain(["Phase 1", "Phase 2", "Phase 3", "Phase 4", "Phase 5", "Phase 6"])
       .range(["#E66100", "#1AFF1A", "#5D3A9B", "#1A85FF", "#FEFE62", "#D35FB7"])
   // Scatterplot Dots
   svg.selectAll("circle")
       .data(data)
       .join("circle")
       .attr("cx", d => xScale(d.production_budget))
       .attr("cy", d => yScale(d.worldwide_box_office))
       .attr("r", 5)
       .attr("fill", d => colorPhase(d.mcu_phase))
       // Tooltip Interactions
       .on("mouseover", function (event,d) {
           tooltip
               .style("opacity", 1)
               .html(`<strong>${d.movie_title}</strong><br/>Worldwide Box Office: ${formatComma(+d.worldwide_box_office)} <br/>Production Budget: ${formatComma(+d.production_budget)}<br/>Phases: ${d.mcu_phase}`);
   })
       .on("mousemove", function (event) {
           tooltip
               .style("left", `${event.pageX + 12}px`)
               .style("top", `${event.pageY - 24}px`);
   })
       .on("mouseleave", function () {
           tooltip.style("opacity", 0);
   });


})
