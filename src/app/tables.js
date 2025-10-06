import {
  useGetRegularTable,
  useGetComparedToSameRoundLastYearTable,
  useGetComparedToSameGameLastYearTable,
  useGetKonstgrassTable,
  useGetRealgrassTable,
} from "@/hooks"

export const REGULAR_TABLE = {
  label: "NormalSvenskan",
  generateTable: useGetRegularTable,
}

export const COMPARED_TO_SAME_ROUND = {
  label: "JämförtMotSammaOmgångIFjolSvenskan",
  generateTable: useGetComparedToSameRoundLastYearTable,
}

export const COMPARED_TO_SAME_GAME = {
  label: "JämförtMotSammaMatchIFjolSvenskan",
  generateTable: useGetComparedToSameGameLastYearTable,
}
export const KONSTGRASS = {
  label: "KonstgräsSvenskan",
  generateTable: useGetKonstgrassTable,
}
export const REALGRASS = {
  label: "GräsSvenskan",
  generateTable: useGetRealgrassTable,
}
