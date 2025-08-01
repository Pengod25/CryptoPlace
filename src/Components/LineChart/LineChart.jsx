import React, { useEffect, useState } from 'react'
import Chart from 'react-google-charts'

const LineChart = ({historicalData}) => {

    const [data, setData] = useState([['Date', 'Price']])

    useEffect(() => {
        let copyData = [['Date', 'Price']];
        if(historicalData.prices){
            historicalData.prices.map((item) => {
                copyData.push([`${new Date(item[0]).toLocaleDateString().slice(0, 4)}`, item[1]])
            })
            setData(copyData);
        }
    },[historicalData])

  return (
   <Chart 
        chartType='LineChart'
        data={data}
        height='100%'
        legendToggle
        />
  )
}

export default LineChart