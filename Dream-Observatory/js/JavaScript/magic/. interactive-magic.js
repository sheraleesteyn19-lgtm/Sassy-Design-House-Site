/* =========================================
   OPTIONAL INTERACTIVE MAGIC
========================================= */

window.addEventListener("click",(event)=>{

    /* MAGIC FLASH */

    const flash =
    new BABYLON.PointLight(

        "magicFlash",

        new BABYLON.Vector3(

            Math.random() * 10 - 5,

            5,

            Math.random() * 10 - 5

        ),

        scene

    );

    flash.diffuse =
    new BABYLON.Color3(

        Math.random(),

        Math.random(),

        Math.random()

    );

    flash.intensity = 8;

    setTimeout(()=>{

        flash.dispose();

    },300);

});
