$("style").last().append(`
#users .uzr.maeid .fitimg.u-pic {
  border-radius: 100px !important;
  margin-top: 2px !important;
  height: 55px !important;
  margin-left: -5px !important;
  width: 55px;
}
#users .uzr.maeid .d-flex.dots {
  margin-top: 7px !important;
  margin-left: 5px;
}
#users .uzr.maeid .u-msg {
  text-align: center;
  -webkit-background-clip: text;
  padding: 1px !important;
  font-size: 89% !important;
  -webkit-text-fill-color: #0000;
  background-image: url(https://up6.cc/2026/04/177561725091751.gif);
  color: transparent !important;
  background-size: 90% 100%;
}
#users .uzr.maeid .ustat {
  width: 12px !important;
  border-radius: 0px 50px 50px 50px !important;
  height: 12px !important;
  min-height: 0% !important;
  z-index: 0 !important;
}
#users .uzr.maeid span.uhash {
  margin-right: 324px;
  margin-top: 24px;
  margin-left: 0px;
}
#users .uzr.maeid img.co {
  transform: rotate(90deg);
  margin-top: -60px !important;
  margin-right: 282px;
}
#users .uzr.maeid {
  box-shadow: inset 0 0 0 rgba(0,0,0,.08),0 0 2px #000;
  margin-bottom: 3px !important;
  margin-top: 2px !important;
  border-radius: 4px;
  background-size: cover;
  border: 1px solid #fff;
}
#users .uzr.maeid .c-flex.fr {
  margin-left: -4px!important;
  float: left;
}
#users .uzr.maeid .d-flex.fl {
  padding-right: 0px !important;
}
#users .uzr.maeid .u-topic {
  margin-left: 5px;
}
#users .uzr.maeid .maeid_star1 {
  width: 70px;
  margin-top: -8px;
  height: 70px;
  margin-left: -8px;
}
#users .uzr.maeid .maeid_icon1 {
  float: right;
  width: 20px;
  margin-top: 0px;
  margin-right: 5px;
  cursor: pointer;
}
`);

var me_usermaeid = setInterval(function () {
  if (myid != null) {
    clearInterval(me_usermaeid);
    $("#users .uzr:contains('معيض')").addClass("maeid");
    $("#users .uzr.maeid .fitimg.u-pic").append('<img class="maeid_star1" src="https://up6.cc/2026/04/177561835280921.png">');
    $("#users .uzr.maeid .c-flex.fr").after('<div id="maeid_mood1" class="label label-primary" style=" margin-bottom: 1px; display: inline-block;width: 100%;margin-top: 10px;height: 22px;cursor: pointer;border-radius: 50px;padding: 0px;background-image: linear-gradient(-225deg, #000 0%, #000 29%, #ff8c00 67%, #000 100%);" href="https://www.shm0.net/">معــيض .. يركض بين الازهار</div>');
    $("#users .uzr.maeid span.u-topic").after('<img id="maeid_story1" class="maeid_icon1" title="ستوري" style="float: right;width: 20px;margin-top: 0px;margin-right: 5px;cursor: pointer;" src="https://up6.cc/2026/04/177561740267331.gif">');
    $("#users .uzr.maeid span.uhash, #users .uzr.maeid img.co").hide();
    $("#upro").before('<div id="movonmaeid" onclick="$(this).hide().html(``);" class="moveonmaeid" style="display:none;width:100%;height:100%;z-index:999999;position: fixed;left: 0px;top: 0px;background-color: rgba(0, 0, 0, 0.6);">');
    $("div#users .uzr.maeid .maeid_icon1").click(function () {
      $("#movonmaeid").show();
      $("#movonmaeid").addClass("maeid");
      $("#movonmaeid").before('<div class="modal-dialog fr break" style="height: 338px; max-width: 340px; min-width: 300px; min-height: 599px;overflow: visible;margin-top:40px;"></div>');
      $("#movonmaeid").append('<div style="max-width: 340px; min-width: 300px; color:white; width: 338px; float: right;" class="modal-header label-primary"><span class="pull-right clickable badge"><i class="fa fa-times"></i></span><label style="margin:1px; float: right;" > ستوري معيض </label></div>');
      $("#movonmaeid").append('<iframe id="ifr_maeid1" style="max-width: 340px;min-width: 300px;right: 0; top: 35px; left: auto;" class="modal in" role="dialog" style="z-index: 2100; display: none;" src="https://www.youtube.com/embed/ubts5AU4kWA" allowfullscreen="" width="338" height="490" frameborder="0"></iframe>');
      $("#ifr_maeid1").show(function () {
        $("#upro").modal("hide");
      });
    });
  }
}, 1000);
