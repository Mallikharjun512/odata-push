sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"

], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("project6.controller.View1", {
        onInit() {
        },
        onSelectionChange(oEvent) {
            var oItem = oEvent.getParameter("selectedItem");
            var sPath = oItem.getBindingContext().getPath();

            var oList = this.getView().byId("Categorieslist");
            oList.bindElement(sPath);

            var oModel = this.getView().getModel();
            oModel.read("/Products",
                {
                    urlParameters:
                    {
                        "$top": 10
                    },
                    success: function (oData, response) {
                        console.log(oData)
                    },
                    error: function (oError) {
                        console.log(oError)
                    }
                }
            )

        },
        onCreatecategory() {
            var oModel = this.getView().getModel(oModel);
            if (!this.iProductID) {
                this.iProductID = 99;
            }
            else {
                this.iProductID += 1;
            }

            var oPayload = {
                "ID": this.iProductID,
                "Name": "Packaged Foods",

                "Products": [
                    {
                        "ID": 501,
                        "Name": "Oats",
                        "Description": "Instant oats",
                        "Price": "2.50",
                        "Rating": 4,
                        "ReleaseDate": "/Date(1672444800000)/"
                    },
                    {
                        "ID": 502,
                        "Name": "Corn Flakes",
                        "Description": "Breakfast cereal",
                        "Price": "3.00",
                        "Rating": 5,
                        "ReleaseDate": "/Date(1672531200000)/"
                    }
                ]
            }

            oModel.create("/Categories", oPayload, {
                success: function (oData) {

                    MessageBox.success("Categoty created" + oData.Name)

                },
                error: function (oError) {
                    var oMsg = JSON.parse(oError.responseText)
                    MessageBox.error(oMsg.error.innererror.message)



                }
            }
            )
        },
    })
})