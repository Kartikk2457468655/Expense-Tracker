import { useState } from "react"

export function useFilter(dataList, callback) {
  const [query, setQuery] = useState('')
  const filteredData = dataList.filter((data) => 
    callback(data).toLowerCase().includes(query.toLowerCase())
  )

  return [setQuery, filteredData]
}

