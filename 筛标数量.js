const date = ['2025-01','2025-02','2025-03','2025-04','2025-05','2025-06','2025-07',
'2025-08','2025-09','2025-10','2025-11','2025-12']

option = {
  xAxis: {
    type: 'category',
    data: date
  },
  legend:{
    data: ['总发标数','初筛保留数','重点跟踪未放弃数','初筛/总发标','重点跟踪/初筛','重点跟踪/总发标'],
    selected: {
      '总发标数': true,
      '初筛保留数': true,
      '重点跟踪未放弃数': true,
      '初筛/总发标': false,
      '重点跟踪/初筛': false,
      '重点跟踪/总发标': false
    }
  },
  tooltip:{
    trigger: 'axis' 
  },
  yAxis: [{
    type: 'value'
  },
  {
    type: 'value'
  }
  ],
  series: [
    {
      data: [1711,2124,2099,2334,2481,2299,2921,2643,2571,2956,2653,1328],
      type: 'line',
      name: '总发标数',
      markLine: {
        data: [
          {type: 'average', name: '平均值'}
        ]
      }
    },
    {
      data: [null,null,null,null,null,null,684,877,922,946,1027,541],
      type: 'line',
      name: '初筛保留数',
      markLine: {
        data: [
          {type: 'average', name: '平均值'}
        ]
      }
    },
    {
      data: [null,null,null,null,null,null,99,168,209,179,154,110],
      type: 'line',
      name: '重点跟踪未放弃数',
      markLine: {
        data: [
          {type: 'average', name: '平均值'}
        ]
      }
    },
     {
      data: [null,null,null,null,null,null,0.2342,0.3318,0.3586,0.32,0.3871,0.4074],
      type: 'line',
      name: '初筛/总发标',
      yAxisIndex:1,
      tooltip:{
        valueFormatter: function (value) {
          return (value * 100).toFixed(2) + '%';
        }
      },
      markLine: {
        data: [
          {type: 'average', name: '平均值'}
        ]
      }
    },
    {
      data: [null,null,null,null,null,null,0.1447,0.1916,0.2267,0.1892,0.15,0.2033],
      type: 'line',
      name: '重点跟踪/初筛',
      yAxisIndex:1,
      tooltip:{
        valueFormatter: function (value) {
          return (value * 100).toFixed(2) + '%';
        }
      },
      markLine: {
        data: [
          {type: 'average', name: '平均值'}
        ]
      }
    },
    {
      data: [null,null,null,null,null,null,0.03389,0.06356,0.08129,0.06055,0.05805,0.08283],
      type: 'line',
      name: '重点跟踪/总发标',
      yAxisIndex:1,
      tooltip:{
        valueFormatter: function (value) {
          return (value * 100).toFixed(2) + '%';
        }
      },
      markLine: {
        data: [
          {type: 'average', name: '平均值'}
        ]
      }
    },
   
  ]
};