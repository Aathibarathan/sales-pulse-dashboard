export type Year = 2022 | 2023 | 2024;

export type MonthSale = {
  month: string;
  shortMonth: string;
  sales: number;
};

export const years: Year[] = [2022, 2023, 2024];

const monthlySales: Record<Year, number[]> = {
  2022: [412000, 438000, 471000, 452000, 489000, 516000, 498000, 532000, 507000, 548000, 601000, 684000],
  2023: [468000, 491000, 524000, 501000, 546000, 574000, 559000, 596000, 568000, 624000, 688000, 752000],
  2024: [526000, 548000, 586000, 561000, 608000, 637000, 621000, 665000, 638000, 701000, 769000, 842000],
};

const monthNames = [
  ["January", "Jan"], ["February", "Feb"], ["March", "Mar"],
  ["April", "Apr"], ["May", "May"], ["June", "Jun"],
  ["July", "Jul"], ["August", "Aug"], ["September", "Sep"],
  ["October", "Oct"], ["November", "Nov"], ["December", "Dec"],
];

export const salesByYear: Record<Year, MonthSale[]> = Object.fromEntries(
  years.map((year) => [
    year,
    monthlySales[year].map((sales, index) => ({
      month: monthNames[index][0],
      shortMonth: monthNames[index][1],
      sales,
    })),
  ]),
) as Record<Year, MonthSale[]>;

export function getTotalSales(year: Year) {
  return salesByYear[year].reduce((total, entry) => total + entry.sales, 0);
}

export function getYearGrowth(year: Year) {
  const previousYear = (year - 1) as Year;
  const previousTotal = getTotalSales(previousYear);
  return ((getTotalSales(year) - previousTotal) / previousTotal) * 100;
}
