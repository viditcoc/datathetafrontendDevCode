const exportConfigs = {
  utilization: [
    "item_id",
    "loc_id",
    "productgroup",
    "shift",
    "starttime",
    "endtime",
    "activehours",
    "oee",
    "week",
    "month",
    "monthno",
  ],
  remarks: [
    "date",
    "time",
    "item_id",
    "name",
    "status",
    "remark",
    "user_name",
    "loc_id",
    "remark_id",
    "remark_category_id",
  ],
 
};

export const getExportKeysFor = (page) => exportConfigs[page] || [];
