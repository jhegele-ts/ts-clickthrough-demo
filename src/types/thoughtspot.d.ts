// IMPORTANT NOTE: The definitions below are partial and used for
// convenience. DO NOT USE THIS IN PRODUCTION.

declare type TsUpdateFilterEventFilter = {
  column: string;
  oper: "IN" | "EQ";
  values: string[] | number[] | boolean[];
};

declare type TsUpdateFilterEventPayload =
  | {
      filter: TsUpdateFilterEventFilter;
    }
  | {
      filters: TsUpdateFilterEventFilter[];
    };

declare type TsEntityHeader = {
  __typename: string;
  description?: string | null;
  displayName: string;
  guid: string;
};

declare type TsGeoConfig = {
  __typename: "GeoConfig";
  columnGuid: string;
  customFileGuid: string;
  fixedValue: string;
  geometryType: string;
  parent: TsGeoConfig | null;
  type: string;
};

declare type TsAnswerColumn = {
  __typename: "AnswerColumn";
  aggregationType: string;
  baseColumnType: string;
  calendarGuid: string;
  chartSpecificColumnType: string;
  columnProps: {
    __typename: "AnswerColumnProps";
    columnProperties: unknown | null;
    version: string;
  };
  customCalendarType: string | null;
  customOrder: unknown[];
  dataType: string;
  dynamicTitle: string;
  format: unknown | null;
  formatPattern: string | null;
  formatType: string | null;
  formulaId: string;
  geoConfig: TsGeoConfig | null;
  id: string;
  isAdditive: boolean;
  isAggregateApplied: boolean;
  isEditable: boolean;
  isGroupBy: boolean;
  isMandatory: boolean;
  isStrictDateColumn: boolean;
  isTimeBucketRestricted: boolean;
  isUserDefinedTitle: boolean;
  legacyColumnFormatProperties: unknown | null;
  legacySheetProperties: unknown | null;
  name: string;
  referencedColumns: TsEntityHeader[];
  referencedTables: TsEntityHeader[];
  showGrowth: boolean;
  timeBucket: string;
  type: "ATTRIBUTE" | "MEASURE";
  uniqueValues: string | null;
};

declare type TsAttributePoint = {
  column: TsAnswerColumn;
  value: string;
};

declare type TsMeasurePoint = {
  column: TsAnswerColumn;
  value: number;
};

declare type TsClickedPoint = {
  selectedAttributes: TsAttributePoint[];
  deselectedAttributes: TsAttributePoint[];
  selectedMeasures: TsMeasurePoint[];
  deselectedMeasures: TsMeasurePoint[];
};

declare type TsVizPointClickPayloadData = {
  clickedPoint: TsClickedPoint;
  selectedPoints: TsClickedPoint[];
  embedAnswerData: Record<string, unknown>;
  vizId: string;
};
