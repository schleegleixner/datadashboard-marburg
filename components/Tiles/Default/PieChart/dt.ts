import { TileDatasourceType, TilePayloadType } from '@schleegleixner/react-statamic-api'
import { ActionDimensionsType } from '@/mapping/dimensionMapping'
import type { PieSeriesOption } from 'echarts'

export type PieChartDataType = PieSeriesOption['data']

export type ChartProps = {
  tile_payload: TilePayloadType
  datasource: TileDatasourceType
  variant: ActionDimensionsType
}
