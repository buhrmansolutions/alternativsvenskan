"use client"
import { useState } from "react"
import Image from "next/image"
import {
  useGetRegularTable,
  useGetComparedToSameRoundLastYearTable,
  useGetComparedToSameGameLastYearTable,
  useGetKonstgrassTable,
  useGetRealgrassTable,
} from "@/hooks"
import { RESULTS_2023 } from "@/constants"
import * as TABLES from "./tables"

export default function Home() {
  const [currentTable, setCurrentTable] = useState(
    Object.values(TABLES)[0].label
  )

  const changeTable = (e) => {
    setCurrentTable(e.target.value)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <select
        value={currentTable}
        onChange={changeTable}
        style={{ background: "transparent" }}
      >
        {Object.values(TABLES).map((table) => (
          <option value={table.label}>{table.label}</option>
        ))}
      </select>
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <table style={{ width: "100%" }}>
          <thead style={{ fontWeight: "bold" }}>
            <tr>
              <td>Lag</td>
              <td>Matcher</td>
              <td>+ / -</td>
              <td>Gjorda mål</td>
              <td>Insläppta mål</td>
              <td>Poäng</td>
            </tr>
          </thead>
          <tbody>
            {Object.values(TABLES)
              .find(({ label }) => label === currentTable)
              .generateTable()
              .map(
                (
                  { name, points, goalDiff, games, goalsMade, goalsConceded },
                  index
                ) => (
                  <tr>
                    <td>
                      {index + 1}. {name}
                    </td>
                    <td>{games}</td>
                    <td>{goalDiff}</td>
                    <td>{goalsMade}</td>
                    <td>{goalsConceded}</td>
                    <td>{points}</td>
                  </tr>
                )
              )}
          </tbody>
        </table>
      </div>
    </main>
  )
}
