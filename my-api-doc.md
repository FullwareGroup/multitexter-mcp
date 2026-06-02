Auth
Add folder description…

﻿

Authorization
Bearer Token
This folder is using an authorization helper from collection Multitexter
POST
Login
{{multitexter_base_url}}/app/login
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"email":"ekponoambrose@gmail.com",
"password":"password"
}
Example
Login
Request
Postman CLI
postman request POST '{{local}}/app/login' \
 --body '{
"email":"ekponoambrose@gmail.com",
"password":"password"
}'
200 OK
Response
Body
Headers (10)
View More
json
{
"data": {
"id": 1,
"firstname": "Ekpono",
"othernames": null,
"lastname": null,
"displayname": "",
"gender": "Male",
"mobilenumber": "08137787345",
"othernumbers": null,
"country_id": 154,
"state_id": 25,
"email": "ekponoambrose@gmail.com",
"userpass": "",
"api_token": "3VHw4G6jWrMvifOcZCG7hYQKPhVg93s82x0RtgvIE8azMx9AeAeQmNo9EZvP",
"altemail": "",
"user_type_id": 1,
"user_group_id": 1,
"user_status_id": 2,
"superactive": 0,
"lastonline": 1652205908,
"activation": "ecb7dd02b5f41f37c9cd9d1a2fa125a045277cc0",
"ip4address": "127.0.0.1",
"browser": "PostmanRuntime/7.26.10",
"created": "2022-05-10T18:05:08.000000Z",
"modified": "2022-05-10T18:05:08.000000Z",
"updated_at": null,
"activation_code": "3cc2462e007a3f7e27c7a941",
"activated": 0,
"facebook_id": 0,
"oauth_provider": null,
"access_token": null,
"lft": null,
"rght": null,
"registerfrom": "",
"parent_id": null,
"apptoken": "",
"referer": "",
"category": 0,
"description": null,
"lastbonus": "2022-05-10 19:05:08",
"issales": 0,
"isflagged": 0,
"commission": 0,
"lastmailsent": null
},
"token": "3VHw4G6jWrMvifOcZCG7hYQKPhVg93s82x0RtgvIE8azMx9AeAeQmNo9EZvP",
"balance": "0.00",
"status": 1
}
POST
Register a user
{{local}}/app/register
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"firstname":"testfirst",
"lastname":"testlast",
"mobile_number":"2348000000000",
"email":"test1@test.com",
"password":"password",
"password_confirmation":"password"
}
Example
Register a user
Request
Postman CLI
postman request POST '{{local}}/app/register' \
 --body '{
"firstname":"testfirst",
"lastname":"testlast",
"mobile_number":"2348000000000",
"email":"test1@test.com",
"password":"password",
"password_confirmation":"password"
}'
200 OK
Response
Body
Headers (10)
View More
json
{
"status": 1,
"data": {
"token": "N3KHPDvG5mwhxLoPL4qvVyknGR3dyb80nYELjribRuf5ROotYFWj6popIA5t",
"msg": "Your account has been created successfully. You can check your mail to get started",
"code": "8bbfd022f7b7629743b16a19"
}
}
POST
Login Prod
{{multitexter}}/app/login
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"email":"enilayiwola@gmail.com",
"password":"eniola"
}
POST
User Details
{{multitexter_base_url}}/app/detail
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Example
User Details
Request
Postman CLI
postman request POST '{{multitexter}}/app/detail'
200 OK
Response
Body
Headers (10)
View More
json
{
"success": {
"fullname": "Ekpono",
"userid": 1,
"displayname": "",
"mobilenumber": "08137787345",
"email": "ekponoambrose@gmail.com",
"activated": 0,
"created": "2022-05-10T18:05:08.000000Z",
"balance": "0.00",
"lastmessage": "0000-00-00",
"freesms": 0,
"bundle": {
"bundlebalance": 0,
"expire": false,
"isbundle": 0
}
}
}
Update Profile
Add folder description…

﻿

Authorization
Bearer Token
This folder is using an authorization helper from collection Multitexter
POST
Update user profile
{{local}}/app/update-profile
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"mobile_number":"090"
}
POST
Update Webhook Setting
{{multitexter_base_url}}/app/webhook-settings
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"webhook_url" : "https://google.com",
"webhook_enabled" : false
}
Send Messages
Add folder description…

﻿

Authorization
Bearer Token
This folder is using an authorization helper from collection Multitexter
POST
Send SMS using our online API
{{multitexter}}/app/sendsms
Add request description…

﻿

Body
raw (json)
json
{
"email":"oluwabling@gmail.com",
"password":"password",
"message":"Just testing :)",
"sender_name":"End2EndPay",
"recipients": "2348169500430"
}
Example
Send SMS using our online API
Request
View More
Postman CLI
postman request POST '{{multitexter}}/app/sendsms' \
 --header 'Authorization: Bearer jACp34gREfN3tU23ONDAzZ1HKPMfNbllpPDl0BFUNIDMrHHxyV2JZ1HMlQx0' \
 --body '{
"message":"Just testing :)",
"sender_name":"End2EndPay",
"recipients": "2348169500430"
}'
200 OK
Response
Body
Headers (16)
json
{
"status": 1,
"msgid": "msg_63c53d0fcefe3",
"units": 2,
"balance": "4309.00",
"msg": "Message has been sent"
}
POST
Schedule SMS
{{local}}/app/sendsms
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"country_code": 233,
"forcednd": 1,
"listids": "",
"message": "hello",
"message_type": 1,
"recipients": "233547203992",
"sender_name": "test",
"sendtime":"2023-03-21T11:22:00.000Z",
"source": "web"
}
Example
Success Response - Messages in bulk
Request
View More
Postman CLI
postman request POST '{{local}}/app/sendsms' \
 --body '{
"country_code": 180,
"forcednd": 1,
"listids": "",
"message": "hellos",
"message_type": 1,
"recipients": "+2347027535217,2349054988993,2349050691316,2349052611145,2349055560341,2349053971816,2349058639070,2349050888779,2348113783592,2348119007057,2348110798678,2348117016631,2348118628286,2348113932315,2348113032315,2348115150941,2348118651445,2348112490273,2348112619418,2348114684604,2348114222700,2348157758278,2348157481766,2348153672448,2348159722465,2348153067319,2348151818118,2348151172553,2348158680195,2348152082711,2349151765004,2349151764422,2349150888365,2349151740267,2349155002651,2349151625654,2349152705348,2347051730148,2347055556901,2347054164053,2347051881710,2347050506979,2347057474366,2347058708141,2347055958018,2347059956684,2347052100680,2347059851222,2347057587158,2347058465556,2348053572427,2348053459912,2348055770177,2348053411599,2348053772804,2348057686423,2348057237705,2348058777980,2348055616900,2348051403334,2348050566422,2348050381969,2348054174963,2348053559072,2348053083065,2348053933575,2348055279014,2348050601013,2348052060970,2348059754663,2348057825993,2348051171669,2348058101244,2348056119642,2348054247645,2348077889698,2348076128908,2348072463498,2348075373001,2348077338504,2348076553634,2348077827532,2348077748206,2348075906662,2348071887513,2348076776424,2348077608240,2348077557775,2347014552015,2347010626729,2347017065656,2347019429882,2347017879052,2349015890643,2349049786029,2349043151744,2349046809598,2349043700869,2349048566271,2349047328617,2349046558289,2349045171442,2347081313909,2347084404357,2347089549958,2347089894917,2347087301696,2347082360960,2347080712555,2347085120484,2347083714344,2347087138932,2347083144374,2349129339592,2349129455948,2349124248632,2349127503343,2349125264090,2349121128132,2349073954940,2349077021223,2349076222606,2349076605027,2349070404195,2349076928135,2349074132361,2349076830243,2349076271669,2349027091751,2349026915066,2349029370630,2349021262699,2349025603506,2349023193207,2349029528749,2348084228210,2348083334898,2348081222854,2348088933200,2348083118101,2348088662886,2348082846808,2348023362348,2348023925444,2348023065435,2348023092712,2348023530114,2348028987051,2348022224837,2348028900749,2348028300041,2348023084583,2348023542390,2348025584274,2348028255119,2348029511733,2348020593650,2348023508717,2348023131438,2348025522708,2348023187192,2348023353743,2348029817974,2348022769571,2348024781952,2348025333492,2348023231454,2348023401008,2348023093573,2348023460103,2348023120839,2348022235163,2348026273637,2348024241544,2348029990963,2348027222822,2348023218854,2348028223969,2348021222413,2348023033614,2348024911524,2348021159509,2348029442907,2348125246560,2348124195670,2348126266296,2348128308775,2348127740764,2348124318769,2348123149903,2348126488438,2348120193633,2348128569298,2348127503345,2348129160000,2348124446304,2348128849576,2349091275189,2349097438566,2349093613800,2349092307953,2348183583931,2348180745354,2348186973744,2348187490020,2348183525586,2348181184700,2348180105586,2348182203036,2349085602071,2348171223785,2348170282517,2348170437784,2348179856900,2348092220918,2348094000076,2348098479042,2348092541790,2348095382081,2348093871430,2348096339516,2348095323430,2348094882099,2348098000929,2347025134436,2347026242619,2347026595257,2347048268785,2347043451178,2347049976248,2347047587127,2347043034402,2347043454412,2349066702133,2349060077175,2349068668708,2349068381776,2349065760224,2349066006811,2349068500438,2349069385787,2349068058690,2349060083348,2349060554238,2349064044795,2349067797785,2349069157189,2349160888157,2349168051524,2349164124910,2349165187961,2349162837261,2349163014088,2349165460828,2349168085488,2349160897193,2348139379842,2348136769465,2348137082700,2348137107913,2348136023232,2348134551476,2348132019227,2348130951786,2348135567728,2348137563718,2348138624822,2348130243764,2348135190141,2348135088362,2348139451678,2348135084300,2348133821517,2348139031985,2348136633606,2348131126291,2348132704592,2348135841331,2348137293968,2348134608079,2348132184021,2348135614849,2348134539500,2348139758513,2348134449589,2348136078600,2348139512525,2348132941795,2348139574838,2349035513969,2349038529412,2349039902361,2349033368594,2349038503535,2349030996787,2349031360418,2349033681253,2349035265835,2348141347315,2348141693421,2348141375510,2348145479751,2348144922029,2348149457265,2348147321409,2348149760136,2348144964690,2348140178835,2348145490248,2348142301054,2348141543418,2348147595865,2348143289319,2349131363361,2349133981861,2349135443724,2349139171488,2349138139449,2348038347048,2348035460328,2348035945920,2348030552940,2348035375245,2348034426997,2348038264770,2348036655983,2348038047749,2348033502524,2348036308177,2348038564918,2348036670135,2348030511664,2348032747735,2348032005611,2348033707846,2348032163310,2348034009284,2348037029105,2348033336547,2348033671703,2348037129162,2348036541490,2348033193912,2348039462091,2348033296278,2348035294014,2348036709817,2348039641320,2348033227095,2348033444918,2348034991545,2348037219260,2348035849775,2348035058726,2348034929999,2348033459352,2348034287004,2348032925483,2348033254339,2348038229461,2348035039900,2348038620408,2348033595716,2348033907711,2348033270687,2348036461141,2348030454946,2348035726084,2348037599116,2348036271014,2348035047376,2348035249104,2348035266197,2348035469850,2348033837731,2348033324008,2348033281246,2348030775318,2348037817223,2348032223434,2348034283881,2348035807412,2348034033040,2348033526409,2348034546250,2348034005010,2348039284476,2348030824209,2348037274409,2348031375884,2348033038226,2348033562281,2348034168350,2348033260049,2348034828792,2348030776365,2348034972105,2348032199458,2348031858787,2348032069390,2348033014464,2348034220304,2348035374484,2348065219077,2348062409046,2348063848010,2348065448478,2348069091733,2348066751705,2348066404101,2348068965115,2348067533327,2348064542219,2348061335499,2348060289892,2348066262717,2348066143743,2348060468388,2348065829110,2348069508695,2348062253557,2348063008282,2348065660704,2348067530328,2348061247629,2348064230785,2348068889248,2348068875126,2348066453309,2348066102005,2348062242637,2348060088272,2348067940741,2348066866542,2348069772909,2348066703351,2348068738962,2348064541493,2348066088460,2348069470804,2348066214526,2348069135869,2348066920000,2348060641105,2348066984313,2348068862612,2348067820886,2348069774339,2348069137511,2348061659106,2348068797487,2348069449670,2348066794992,2348161658715,2348167014152,2348162879301,2348161178721,2348165454050,2348161738845,2348163358213,2348160610670,2348165575750,2348167722852,2348168851311,2348165547338,2348164080197,2348167048522,2348169716296,2348169883232,2348162643703,2348160644149,2348162669519,2348164732484,2348166147673,2348164326418,2348166797756,2348168620279,2348168747319,2348168335929,2348167663983,2348163540891,2348161340325,2348168055266,2348164090817,2347036578130,2347031312205,2347038002622,2347032372282,2347031850374,2347030857132,2347031921505,2347037889926,2347032823978,2347035572548,2347038262096,2347030237091,2347037574224,2347035956139,2347037514563,2347031141625,2347030973607,2347033440309,2347036363407,2347038365571,2347037344339,2347037354571,2347031388750,2347038157118,2347031781973,2347033858088,2347037490069,2347034484644,2347035193436,2347031321296,2347039842803,2347035049980,2347035152231,2347030241111,2347030818192,2347033239295,2347031056005,2347036220290,2347038437971,2347038015148,2347033391940,2347035566338,2347030076622,2347037390753,2347062923425,2347065767519,2347065991852,2347065444410,2347069991403,2347066573289,2347062064333,2347063642406,2347064793437,2347060888822,2347067379387,2347063338300,2347063363207,2347065185379,2347062787769,2347065890280,2347062844123,2347065117310,2347068825440,2347066633645,2347066132582,2347062252987,2347062671316,2347066426485,2347069469544,2347065352243,2347068333901,2347064994957,2347063872156,2347060425521,2347065341529,2347062356979,2347061243135,2347067485777,2347066601225,2347064216265,2348100398346,2348109307230,2348100438940,2348101730805,2348108976415,2348101071565,2348105625953,2348102424270,2348100205664,2348105391563,2348109453171,2348106615889,2348104153755",
"sender_name": "testblin",

    "source": "web"

}'
200 OK
Response
Body
Headers (10)
json
{
"status": 1,
"msgid": "msg_64f87e602bbe7",
"units": 1038,
"balance": "991500.00",
"msg": "Your messages have been sent successfully"
}
POST
Send SMS with contact list
{{local}}/app/sendsms
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"country_code": 233,
"forcednd": 1,
"listids": 56691,
"message": "hello",
"message_type": 1,
"recipients": "",
"sender_name": "test",
"sendtime":"2023-03-21T11:22:00.000Z",
"source": "web"
}
Example
Send SMS with contact list
Request
View More
Postman CLI
postman request POST '{{local}}/app/sendsms' \
 --body '{
"country_code": 233,
"forcednd": 1,
"listids": 56691,
"message": "hello",
"message_type": 1,
"recipients": "",
"sender_name": "test",

    "source": "web"

}'
500 Internal Server Error
Response
Body
Headers (5)
View More
html

<script> Sfdump = window.Sfdump || (function (doc) { var refStyle = doc.createElement('style'), rxEsc = /([.*+?^${}()|\[\]\/\\])/g, idRx = /\bsf-dump-\d+-ref[012]\w+\b/, keyHint = 0 <= navigator.platform.toUpperCase().indexOf('MAC') ? 'Cmd' : 'Ctrl', addEventListener = function (e, n, cb) { e.addEventListener(n, cb, false); }; refStyle.innerHTML = 'pre.sf-dump .sf-dump-compact, .sf-dump-str-collapse .sf-dump-str-collapse, .sf-dump-str-expand .sf-dump-str-expand { display: none; }'; (doc.documentElement.firstElementChild || doc.documentElement.children[0]).appendChild(refStyle); refStyle = doc.createElement('style'); (doc.documentElement.firstElementChild || doc.documentElement.children[0]).appendChild(refStyle); if (!doc.addEventListener) { addEventListener = function (element, eventName, callback) { element.attachEvent('on' + eventName, function (e) { e.preventDefault = function () {e.returnValue = false;}; e.target = e.srcElement; callback(e); }); }; } function toggle(a, recursive) { var s = a.nextSibling || {}, oldClass = s.className, arrow, newClass; if (/\bsf-dump-compact\b/.test(oldClass)) { arrow = '&#9660;'; newClass = 'sf-dump-expanded'; } else if (/\bsf-dump-expanded\b/.test(oldClass)) { arrow = '&#9654;'; newClass = 'sf-dump-compact'; } else { return false; } if (doc.createEvent && s.dispatchEvent) { var event = doc.createEvent('Event'); event.initEvent('sf-dump-expanded' === newClass ? 'sfbeforedumpexpand' : 'sfbeforedumpcollapse', true, false); s.dispatchEvent(event); } a.lastChild.innerHTML = arrow; s.className = s.className.replace(/\bsf-dump-(compact|expanded)\b/, newClass); if (recursive) { try { a = s.querySelectorAll('.'+oldClass); for (s = 0; s < a.length; ++s) { if (-1 == a[s].className.indexOf(newClass)) { a[s].className = newClass; a[s].previousSibling.lastChild.innerHTML = arrow; } } } catch (e) { } } return true; }; function collapse(a, recursive) { var s = a.nextSibling || {}, oldClass = s.className; if (/\bsf-dump-expanded\b/.test(oldClass)) { toggle(a, recursive); return true; } return false; }; function expand(a, recursive) { var s = a.nextSibling || {}, oldClass = s.className; if (/\bsf-dump-compact\b/.test(oldClass)) { toggle(a, recursive); return true; } return false; }; function collapseAll(root) { var a = root.querySelector('a.sf-dump-toggle'); if (a) { collapse(a, true); expand(a); return true; } return false; } function reveal(node) { var previous, parents = []; while ((node = node.parentNode || {}) && (previous = node.previousSibling) && 'A' === previous.tagName) { parents.push(previous); } if (0 !== parents.length) { parents.forEach(function (parent) { expand(parent); }); return true; } return false; } function highlight(root, activeNode, nodes) { resetHighlightedNodes(root); Array.from(nodes||[]).forEach(function (node) { if (!/\bsf-dump-highlight\b/.test(node.className)) { node.className = node.className + ' sf-dump-highlight'; } }); if (!/\bsf-dump-highlight-active\b/.test(activeNode.className)) { activeNode.className = activeNode.className + ' sf-dump-highlight-active'; } } function resetHighlightedNodes(root) { Array.from(root.querySelectorAll('.sf-dump-str, .sf-dump-key, .sf-dump-public, .sf-dump-protected, .sf-dump-private')).forEach(function (strNode) { strNode.className = strNode.className.replace(/\bsf-dump-highlight\b/, ''); strNode.className = strNode.className.replace(/\bsf-dump-highlight-active\b/, ''); }); } return function (root, x) { root = doc.getElementById(root); var indentRx = new RegExp('^('+(root.getAttribute('data-indent-pad') || ' ').replace(rxEsc, '\\$1')+')+', 'm'), options = {"maxDepth":1,"maxStringLength":160,"fileLinkFormat":false}, elt = root.getElementsByTagName('A'), len = elt.length, i = 0, s, h, t = []; while (i < len) t.push(elt[i++]); for (i in x) { options[i] = x[i]; } function a(e, f) { addEventListener(root, e, function (e, n) { if ('A' == e.target.tagName) { f(e.target, e); } else if ('A' == e.target.parentNode.tagName) { f(e.target.parentNode, e); } else { n = /\bsf-dump-ellipsis\b/.test(e.target.className) ? e.target.parentNode : e.target; if ((n = n.nextElementSibling) && 'A' == n.tagName) { if (!/\bsf-dump-toggle\b/.test(n.className)) { n = n.nextElementSibling || n; } f(n, e, true); } } }); }; function isCtrlKey(e) { return e.ctrlKey || e.metaKey; } function xpathString(str) { var parts = str.match(/[^'"]+|['"]/g).map(function (part) { if ("'" == part) { return '"\'"'; } if ('"' == part) { return "'\"'"; } return "'" + part + "'"; }); return "concat(" + parts.join(",") + ", '')"; } function xpathHasClass(className) { return "contains(concat(' ', normalize-space(@class), ' '), ' " + className +" ')"; } addEventListener(root, 'mouseover', function (e) { if ('' != refStyle.innerHTML) { refStyle.innerHTML = ''; } }); a('mouseover', function (a, e, c) { if (c) { e.target.style.cursor = "pointer"; } else if (a = idRx.exec(a.className)) { try { refStyle.innerHTML = 'pre.sf-dump .'+a[0]+'{background-color: #B729D9; color: #FFF !important; border-radius: 2px}'; } catch (e) { } } }); a('click', function (a, e, c) { if (/\bsf-dump-toggle\b/.test(a.className)) { e.preventDefault(); if (!toggle(a, isCtrlKey(e))) { var r = doc.getElementById(a.getAttribute('href').substr(1)), s = r.previousSibling, f = r.parentNode, t = a.parentNode; t.replaceChild(r, a); f.replaceChild(a, s); t.insertBefore(s, r); f = f.firstChild.nodeValue.match(indentRx); t = t.firstChild.nodeValue.match(indentRx); if (f && t && f[0] !== t[0]) { r.innerHTML = r.innerHTML.replace(new RegExp('^'+f[0].replace(rxEsc, '\\$1'), 'mg'), t[0]); } if (/\bsf-dump-compact\b/.test(r.className)) { toggle(s, isCtrlKey(e)); } } if (c) { } else if (doc.getSelection) { try { doc.getSelection().removeAllRanges(); } catch (e) { doc.getSelection().empty(); } } else { doc.selection.empty(); } } else if (/\bsf-dump-str-toggle\b/.test(a.className)) { e.preventDefault(); e = a.parentNode.parentNode; e.className = e.className.replace(/\bsf-dump-str-(expand|collapse)\b/, a.parentNode.className); } }); elt = root.getElementsByTagName('SAMP'); len = elt.length; i = 0; while (i < len) t.push(elt[i++]); len = t.length; for (i = 0; i < len; ++i) { elt = t[i]; if ('SAMP' == elt.tagName) { a = elt.previousSibling || {}; if ('A' != a.tagName) { a = doc.createElement('A'); a.className = 'sf-dump-ref'; elt.parentNode.insertBefore(a, elt); } else { a.innerHTML += ' '; } a.title = (a.title ? a.title+'\n[' : '[')+keyHint+'+click] Expand all children'; a.innerHTML += elt.className == 'sf-dump-compact' ? '
    <span>&#9654;</span>' : '
    <span>&#9660;</span>'; a.className += ' sf-dump-toggle'; x = 1; if ('sf-dump' != elt.parentNode.className) { x += elt.parentNode.getAttribute('data-depth')/1; } } else if (/\bsf-dump-ref\b/.test(elt.className) && (a = elt.getAttribute('href'))) { a = a.substr(1); elt.className += ' '+a; if (/[\[{]$/.test(elt.previousSibling.nodeValue)) { a = a != elt.nextSibling.id && doc.getElementById(a); try { s = a.nextSibling; elt.appendChild(a); s.parentNode.insertBefore(a, s); if (/^[@#]/.test(elt.innerHTML)) { elt.innerHTML += '
    <span>&#9654;</span>'; } else { elt.innerHTML = '
    <span>&#9654;</span>'; elt.className = 'sf-dump-ref'; } elt.className += ' sf-dump-toggle'; } catch (e) { if ('&' == elt.innerHTML.charAt(0)) { elt.innerHTML = '&#8230;'; elt.className = 'sf-dump-ref'; } } } } } if (doc.evaluate && Array.from && root.children.length > 1) { root.setAttribute('tabindex', 0); SearchState = function () { this.nodes = []; this.idx = 0; }; SearchState.prototype = { next: function () { if (this.isEmpty()) { return this.current(); } this.idx = this.idx< (this.nodes.length - 1) ? this.idx + 1 : 0; return this.current(); }, previous: function () { if (this.isEmpty()) { return this.current(); } this.idx = this.idx > 0 ? this.idx - 1 : (this.nodes.length - 1); return this.current(); }, isEmpty: function () { return 0 === this.count(); }, current: function () { if (this.isEmpty()) { return null; } return this.nodes[this.idx]; }, reset: function () { this.nodes = []; this.idx = 0; }, count: function () { return this.nodes.length; }, }; function showCurrent(state) { var currentNode = state.current(), currentRect, searchRect; if (currentNode) { reveal(currentNode); highlight(root, currentNode, state.nodes); if ('scrollIntoView' in currentNode) { currentNode.scrollIntoView(true); currentRect = currentNode.getBoundingClientRect(); searchRect = search.getBoundingClientRect(); if (currentRect.top < (searchRect.top + searchRect.height)) { window.scrollBy(0, -(searchRect.top + searchRect.height + 5)); } } } counter.textContent = (state.isEmpty() ? 0 : state.idx + 1) + ' of ' + state.count(); } var search = doc.createElement('div'); search.className = 'sf-dump-search-wrapper sf-dump-search-hidden'; search.innerHTML = ' 
    <input type="text" class="sf-dump-search-input">
    <span class="sf-dump-search-count">0 of 0<\/span>
        <button type="button" class="sf-dump-search-input-previous" tabindex="-1">
            <svg viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
                <path d="M1683 1331l-166 165q-19 19-45 19t-45-19L896 965l-531 531q-19 19-45 19t-45-19l-166-165q-19-19-19-45.5t19-45.5l742-741q19-19 45-19t45 19l742 741q19 19 19 45.5t-19 45.5z"\/><\/svg><\/button>
                <button type="button" class="sf-dump-search-input-next" tabindex="-1">
                    <svg viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1683 808l-742 741q-19 19-45 19t-45-19L109 808q-19-19-19-45.5t19-45.5l166-165q19-19 45-19t45 19l531 531 531-531q19-19 45-19t45 19l166 165q19 19 19 45.5t-19 45.5z"\/><\/svg><\/button> '; root.insertBefore(search, root.firstChild); var state = new SearchState(); var searchInput = search.querySelector('.sf-dump-search-input'); var counter = search.querySelector('.sf-dump-search-count'); var searchInputTimer = 0; var previousSearchQuery = ''; addEventListener(searchInput, 'keyup', function (e) { var searchQuery = e.target.value; /* Don't perform anything if the pressed key didn't change the query */ if (searchQuery === previousSearchQuery) { return; } previousSearchQuery = searchQuery; clearTimeout(searchInputTimer); searchInputTimer = setTimeout(function () { state.reset(); collapseAll(root); resetHighlightedNodes(root); if ('' === searchQuery) { counter.textContent = '0 of 0'; return; } var classMatches = [ "sf-dump-str", "sf-dump-key", "sf-dump-public", "sf-dump-protected", "sf-dump-private", ].map(xpathHasClass).join(' or '); var xpathResult = doc.evaluate('.//span[' + classMatches + '][contains(translate(child::text(), ' + xpathString(searchQuery.toUpperCase()) + ', ' + xpathString(searchQuery.toLowerCase()) + '), ' + xpathString(searchQuery.toLowerCase()) + ')]', root, null, XPathResult.ORDERED_NODE_ITERATOR_TYPE, null); while (node = xpathResult.iterateNext()) state.nodes.push(node); showCurrent(state); }, 400); }); Array.from(search.querySelectorAll('.sf-dump-search-input-next, .sf-dump-search-input-previous')).forEach(function (btn) { addEventListener(btn, 'click', function (e) { e.preventDefault(); -1 !== e.target.className.indexOf('next') ? state.next() : state.previous(); searchInput.focus(); collapseAll(root); showCurrent(state); }) }); addEventListener(root, 'keydown', function (e) { var isSearchActive = !/\bsf-dump-search-hidden\b/.test(search.className); if ((114 === e.keyCode && !isSearchActive) || (isCtrlKey(e) && 70 === e.keyCode)) { /* F3 or CMD/CTRL + F */ if (70 === e.keyCode && document.activeElement === searchInput) { /* * If CMD/CTRL + F is hit while having focus on search input, * the user probably meant to trigger browser search instead. * Let the browser execute its behavior: */ return; } e.preventDefault(); search.className = search.className.replace(/\bsf-dump-search-hidden\b/, ''); searchInput.focus(); } else if (isSearchActive) { if (27 === e.keyCode) { /* ESC key */ search.className += ' sf-dump-search-hidden'; e.preventDefault(); resetHighlightedNodes(root); searchInput.value = ''; } else if ( (isCtrlKey(e) && 71 === e.keyCode) /* CMD/CTRL + G */ || 13 === e.keyCode /* Enter */ || 114 === e.keyCode /* F3 */ ) { e.preventDefault(); e.shiftKey ? state.previous() : state.next(); collapseAll(root); showCurrent(state); } } }); } if (0 >= options.maxStringLength) { return; } try { elt = root.querySelectorAll('.sf-dump-str'); len = elt.length; i = 0; t = []; while (i < len) t.push(elt[i++]); len = t.length; for (i = 0; i < len; ++i) { elt = t[i]; s = elt.innerText || elt.textContent; x = s.length - options.maxStringLength; if (0 < x) { h = elt.innerHTML; elt[elt.innerText ? 'innerText' : 'textContent'] = s.substring(0, options.maxStringLength); elt.className += ' sf-dump-str-collapse'; elt.innerHTML = '
                        <span class=sf-dump-str-collapse>'+h+'
                            <a class="sf-dump-ref sf-dump-str-toggle" title="Collapse"> &#9664;</a>
                        </span>'+ '
                        <span class=sf-dump-str-expand>'+elt.innerHTML+'
                            <a class="sf-dump-ref sf-dump-str-toggle" title="'+x+' remaining characters"> &#9654;</a>
                        </span>'; } } } catch (e) { } }; })(document);
                    </script>

                    <style> pre.sf-dump { display: block; white-space: pre; padding: 5px; overflow: initial !important; } pre.sf-dump:after { content: ""; visibility: hidden; display: block; height: 0; clear: both; } pre.sf-dump span { display: inline; } pre.sf-dump a { text-decoration: none; cursor: pointer; border: 0; outline: none; color: inherit; } pre.sf-dump img { max-width: 50em; max-height: 50em; margin: .5em 0 0 0; padding: 0; background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAAAAAA6mKC9AAAAHUlEQVQY02O8zAABilCaiQEN0EeA8QuUcX9g3QEAAjcC5piyhyEAAAAASUVORK5CYII=) #D3D3D3; } pre.sf-dump .sf-dump-ellipsis { display: inline-block; overflow: visible; text-overflow: ellipsis; max-width: 5em; white-space: nowrap; overflow: hidden; vertical-align: top; } pre.sf-dump .sf-dump-ellipsis+.sf-dump-ellipsis { max-width: none; } pre.sf-dump code { display:inline; padding:0; background:none; } .sf-dump-public.sf-dump-highlight, .sf-dump-protected.sf-dump-highlight, .sf-dump-private.sf-dump-highlight, .sf-dump-str.sf-dump-highlight, .sf-dump-key.sf-dump-highlight { background: rgba(111, 172, 204, 0.3); border: 1px solid #7DA0B1; border-radius: 3px; } .sf-dump-public.sf-dump-highlight-active, .sf-dump-protected.sf-dump-highlight-active, .sf-dump-private.sf-dump-highlight-active, .sf-dump-str.sf-dump-highlight-active, .sf-dump-key.sf-dump-highlight-active { background: rgba(253, 175, 0, 0.4); border: 1px solid #ffa500; border-radius: 3px; } pre.sf-dump .sf-dump-search-hidden { display: none !important; } pre.sf-dump .sf-dump-search-wrapper { font-size: 0; white-space: nowrap; margin-bottom: 5px; display: flex; position: -webkit-sticky; position: sticky; top: 5px; } pre.sf-dump .sf-dump-search-wrapper > * { vertical-align: top; box-sizing: border-box; height: 21px; font-weight: normal; border-radius: 0; background: #FFF; color: #757575; border: 1px solid #BBB; } pre.sf-dump .sf-dump-search-wrapper > input.sf-dump-search-input { padding: 3px; height: 21px; font-size: 12px; border-right: none; border-top-left-radius: 3px; border-bottom-left-radius: 3px; color: #000; min-width: 15px; width: 100%; } pre.sf-dump .sf-dump-search-wrapper > .sf-dump-search-input-next, pre.sf-dump .sf-dump-search-wrapper > .sf-dump-search-input-previous { background: #F2F2F2; outline: none; border-left: none; font-size: 0; line-height: 0; } pre.sf-dump .sf-dump-search-wrapper > .sf-dump-search-input-next { border-top-right-radius: 3px; border-bottom-right-radius: 3px; } pre.sf-dump .sf-dump-search-wrapper > .sf-dump-search-input-next > svg, pre.sf-dump .sf-dump-search-wrapper > .sf-dump-search-input-previous > svg { pointer-events: none; width: 12px; height: 12px; } pre.sf-dump .sf-dump-search-wrapper > .sf-dump-search-count { display: inline-block; padding: 0 5px; margin: 0; border-left: none; line-height: 21px; font-size: 12px; }pre.sf-dump, pre.sf-dump .sf-dump-default{background-color:#18171B; color:#FF8400; line-height:1.2em; font:12px Menlo, Monaco, Consolas, monospace; word-wrap: break-word; white-space: pre-wrap; position:relative; z-index:99999; word-break: break-all}pre.sf-dump .sf-dump-num{font-weight:bold; color:#1299DA}pre.sf-dump .sf-dump-const{font-weight:bold}pre.sf-dump .sf-dump-str{font-weight:bold; color:#56DB3A}pre.sf-dump .sf-dump-note{color:#1299DA}pre.sf-dump .sf-dump-ref{color:#A0A0A0}pre.sf-dump .sf-dump-public{color:#FFFFFF}pre.sf-dump .sf-dump-protected{color:#FFFFFF}pre.sf-dump .sf-dump-private{color:#FFFFFF}pre.sf-dump .sf-dump-meta{color:#B729D9}pre.sf-dump .sf-dump-key{color:#56DB3A}pre.sf-dump .sf-dump-index{color:#1299DA}pre.sf-dump .sf-dump-ellipsis{color:#FF8400}pre.sf-dump .sf-dump-ns{user-select:none;}pre.sf-dump .sf-dump-ellipsis-note{color:#1299DA}</style>
                    <pre class=sf-dump id=sf-dump-1373449085 data-indent-pad=" ">
                        <span class=sf-dump-note>App\Lib\SMSFormat</span> {
                        <a class=sf-dump-ref>#778</a>
                        <samp data-depth=1 class=sf-dump-expanded>

-                          <span class=sf-dump-public title="Public property">data</span>:
                           <span class=sf-dump-note>array:9</span> [
                           <samp data-depth=2 class=sf-dump-compact>
  "
  <span class=sf-dump-key>country_code</span>" =>
  <span class=sf-dump-num>233</span>
  "
  <span class=sf-dump-key>forcednd</span>" =>
  <span class=sf-dump-num>1</span>
  "
  <span class=sf-dump-key>listids</span>" =>
  <span class=sf-dump-num>56691</span>
  "
  <span class=sf-dump-key>message</span>" => "
  <span class=sf-dump-str title="5 characters">hello</span>"
  "
  <span class=sf-dump-key>message_type</span>" =>
  <span class=sf-dump-num>1</span>
  "
  <span class=sf-dump-key>recipients</span>" =>
  <span class=sf-dump-const>null</span>
  "
  <span class=sf-dump-key>sender_name</span>" => "
  <span class=sf-dump-str title="4 characters">test</span>"
  "
  <span class=sf-dump-key>source</span>" => "
  <span class=sf-dump-str title="3 characters">web</span>"
  "
  <span class=sf-dump-key>user_id</span>" =>
  <span class=sf-dump-num>1</span>
  </samp>]
-                          <span class=sf-dump-public title="Public property">country_id</span>:
                           <span class=sf-dump-num>233</span>
-                          <span class=sf-dump-public title="Public property">remotemsgids</span>: "
                           <span class=sf-dump-str title="17 characters">msg_64f74cb2339ad</span>"
-                          <span class=sf-dump-public title="Public property">recurrent_type</span>:
                           <span class=sf-dump-num>0</span>
-                          <span class=sf-dump-public title="Public property">displayname</span>: "
                           <span class=sf-dump-str title="4 characters">test</span>"
-                          <span class=sf-dump-public title="Public property">message</span>: "
                           <span class=sf-dump-str title="5 characters">hello</span>"
-                          <span class=sf-dump-public title="Public property">message_type_id</span>:
                           <span class=sf-dump-num>1</span>
-                          <span class=sf-dump-public title="Public property">_pagecount</span>:
                           <span class=sf-dump-num>1</span>
-                          <span class=sf-dump-public title="Public property">_unitsrequired</span>:
                           <span class=sf-dump-num>0</span>
-                          <span class=sf-dump-public title="Public property">user_id</span>:
                           <span class=sf-dump-num>1</span>
-                          <span class=sf-dump-public title="Public property">sendlater</span>:
                           <span class=sf-dump-const>false</span>
-                          <span class=sf-dump-public title="Public property">_totalrecipients</span>:
                           <span class=sf-dump-num>0</span>
-                          <span class=sf-dump-public title="Public property">dispatchtime</span>: "
                           <span class=sf-dump-str title="19 characters">2023-09-05 15:43:46</span>"
-                          <span class=sf-dump-public title="Public property">forcednd</span>:
                           <span class=sf-dump-const>true</span>
-                          <span class=sf-dump-public title="Public property">country_code</span>: "
                           <span class=sf-dump-str title="3 characters">234</span>"
-                          <span class=sf-dump-public title="Public property">listrecipients</span>:
                           <span class=sf-dump-note>array:25</span> [
                           <samp data-depth=2 class=sf-dump-compact>
                               <span class=sf-dump-index>0</span> => "
                               <span class=sf-dump-str title="13 characters">2348082617120</span>"
                               <span class=sf-dump-index>1</span> => "
                               <span class=sf-dump-str title="13 characters">2348023710174</span>"
                               <span class=sf-dump-index>2</span> => "
                               <span class=sf-dump-str title="13 characters">2348028748566</span>"
                               <span class=sf-dump-index>3</span> => "
                               <span class=sf-dump-str title="13 characters">2348123172880</span>"
                               <span class=sf-dump-index>4</span> => "
                               <span class=sf-dump-str title="13 characters">2348086340492</span>"
                               <span class=sf-dump-index>5</span> => "
                               <span class=sf-dump-str title="13 characters">2348084577300</span>"
                               <span class=sf-dump-index>6</span> => "
                               <span class=sf-dump-str title="13 characters">2347089209707</span>"
                               <span class=sf-dump-index>7</span> => "
                               <span class=sf-dump-str title="13 characters">2349071999539</span>"
                               <span class=sf-dump-index>8</span> => "
                               <span class=sf-dump-str title="13 characters">2347018415765</span>"
                               <span class=sf-dump-index>9</span> => "
                               <span class=sf-dump-str title="13 characters">2348086020048</span>"
                               <span class=sf-dump-index>10</span> => "
                               <span class=sf-dump-str title="13 characters">2347013599224</span>"
                               <span class=sf-dump-index>11</span> => "
                               <span class=sf-dump-str title="13 characters">2348120317081</span>"
                               <span class=sf-dump-index>12</span> => "
                               <span class=sf-dump-str title="13 characters">2349027857749</span>"
                               <span class=sf-dump-index>13</span> => "
                               <span class=sf-dump-str title="13 characters">2348121567021</span>"
                               <span class=sf-dump-index>14</span> => "
                               <span class=sf-dump-str title="13 characters">2348023306616</span>"
                               <span class=sf-dump-index>15</span> => "
                               <span class=sf-dump-str title="13 characters">2348129072913</span>"
                               <span class=sf-dump-index>16</span> => "
                               <span class=sf-dump-str title="13 characters">2348125782156</span>"
                               <span class=sf-dump-index>17</span> => "
                               <span class=sf-dump-str title="13 characters">2348023460418</span>"
                               <span class=sf-dump-index>18</span> => "
                               <span class=sf-dump-str title="13 characters">2348024056101</span>"
                               <span class=sf-dump-index>19</span> => "
                               <span class=sf-dump-str title="13 characters">2348029930560</span>"
                               <span class=sf-dump-index>20</span> => "
                               <span class=sf-dump-str title="13 characters">2348089494213</span>"
                               <span class=sf-dump-index>21</span> => "
                               <span class=sf-dump-str title="13 characters">2348026291075</span>"
                               <span class=sf-dump-index>22</span> => "
                               <span class=sf-dump-str title="13 characters">2348088240319</span>"
                               <span class=sf-dump-index>23</span> => "
                               <span class=sf-dump-str title="13 characters">2349071300872</span>"
                               <span class=sf-dump-index>24</span> => "
                               <span class=sf-dump-str title="13 characters">2347010113556</span>"
                           </samp>]
-                          <span class=sf-dump-public title="Public property">recipients_numbers</span>: []
-                          <span class=sf-dump-public title="Public property">recipients</span>:
                           <span class=sf-dump-note>array:25</span> [
                           <samp data-depth=2 class=sf-dump-compact>
                               <span class=sf-dump-index>0</span> => "
                               <span class=sf-dump-str title="13 characters">2348082617120</span>"
                               <span class=sf-dump-index>1</span> => "
                               <span class=sf-dump-str title="13 characters">2348023710174</span>"
                               <span class=sf-dump-index>2</span> => "
                               <span class=sf-dump-str title="13 characters">2348028748566</span>"
                               <span class=sf-dump-index>3</span> => "
                               <span class=sf-dump-str title="13 characters">2348123172880</span>"
                               <span class=sf-dump-index>4</span> => "
                               <span class=sf-dump-str title="13 characters">2348086340492</span>"
                               <span class=sf-dump-index>5</span> => "
                               <span class=sf-dump-str title="13 characters">2348084577300</span>"
                               <span class=sf-dump-index>6</span> => "
                               <span class=sf-dump-str title="13 characters">2347089209707</span>"
                               <span class=sf-dump-index>7</span> => "
                               <span class=sf-dump-str title="13 characters">2349071999539</span>"
                               <span class=sf-dump-index>8</span> => "
                               <span class=sf-dump-str title="13 characters">2347018415765</span>"
                               <span class=sf-dump-index>9</span> => "
                               <span class=sf-dump-str title="13 characters">2348086020048</span>"
                               <span class=sf-dump-index>10</span> => "
                               <span class=sf-dump-str title="13 characters">2347013599224</span>"
                               <span class=sf-dump-index>11</span> => "
                               <span class=sf-dump-str title="13 characters">2348120317081</span>"
                               <span class=sf-dump-index>12</span> => "
                               <span class=sf-dump-str title="13 characters">2349027857749</span>"
                               <span class=sf-dump-index>13</span> => "
                               <span class=sf-dump-str title="13 characters">2348121567021</span>"
                               <span class=sf-dump-index>14</span> => "
                               <span class=sf-dump-str title="13 characters">2348023306616</span>"
                               <span class=sf-dump-index>15</span> => "
                               <span class=sf-dump-str title="13 characters">2348129072913</span>"
                               <span class=sf-dump-index>16</span> => "
                               <span class=sf-dump-str title="13 characters">2348125782156</span>"
                               <span class=sf-dump-index>17</span> => "
                               <span class=sf-dump-str title="13 characters">2348023460418</span>"
                               <span class=sf-dump-index>18</span> => "
                               <span class=sf-dump-str title="13 characters">2348024056101</span>"
                               <span class=sf-dump-index>19</span> => "
                               <span class=sf-dump-str title="13 characters">2348029930560</span>"
                               <span class=sf-dump-index>20</span> => "
                               <span class=sf-dump-str title="13 characters">2348089494213</span>"
                               <span class=sf-dump-index>21</span> => "
                               <span class=sf-dump-str title="13 characters">2348026291075</span>"
                               <span class=sf-dump-index>22</span> => "
                               <span class=sf-dump-str title="13 characters">2348088240319</span>"
                               <span class=sf-dump-index>23</span> => "
                               <span class=sf-dump-str title="13 characters">2349071300872</span>"
                               <span class=sf-dump-index>24</span> => "
                               <span class=sf-dump-str title="13 characters">2347010113556</span>"
                           </samp>]
-                          <span class=sf-dump-public title="Public property">network_numbers</span>: []
-                             <span class=sf-dump-public title="Public property">listids</span>:
                              <span class=sf-dump-num>56691</span>
  +"
  <span class=sf-dump-public title="Runtime added dynamic property">batchcost</span>":
  <span class=sf-dump-note>array:3</span> [
  <samp data-depth=2 class=sf-dump-compact>
  "
  <span class=sf-dump-key>totalcost</span>" =>
  <span class=sf-dump-num>0</span>
  "
  <span class=sf-dump-key>network</span>" => []
  "
  <span class=sf-dump-key>totalnumbers</span>" =>
  <span class=sf-dump-num>0</span>
  </samp>]
  </samp>}
  </pre>
  <script>Sfdump("sf-dump-1373449085")</script>
  POST
  Send Personalized SMS
  {{local}}/app/personalized/send
  Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
View More
json
{
"fileurl":"/Applications/XAMPP/xamppfiles/htdocs/Fullware/MultitexterAPI/public/upload/personalized/",
"filename":"15f9f0eec66c8b6.csv",
"message":"testing...",
"displayname":"testblin"
}
Example
Send Personalized SMS
Request
View More
Postman CLI
postman request POST '{{local}}/app/personalized/send' \
 --body '{
"fileurl":"/Applications/XAMPP/xamppfiles/htdocs/Fullware/MultitexterAPI/public/upload/personalized/",
"filename":"15f9f0eec66c8b6.csv",
"message":"testing...",
"displayname":"testblin"
}'
200 OK
Response
Body
Headers (10)
json
{
"status": 1,
"bulk_id": "msg_643fded5b7a72",
"sms_status": "processing",
"msg": "We are processing your message and will be dispatched"
}
POST
Upload CSV for Personalized SMS
{{local}}/app/personalized/messages
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
form-data
personalized
/Users/mac/Downloads/Personalized_format file for 10 000 numbers.csv
Example
Upload CSV for Personalized SMS
Request
View More
Postman CLI
postman request POST '{{local}}/app/personalized/messages' \
 --form 'personalized=@/Users/mac/Downloads/Personalized_format file for 10 000 numbers.csv'
200 OK
Response
Body
Headers (10)
View More
json
{
"msg": "File Uploaded",
"display": "{FIRST NAME}, {MESSAGES}",
"fileurl": "/Applications/XAMPP/xamppfiles/htdocs/Fullware/MultitexterAPI/public/upload/personalized/",
"filename": "15f9f0eec66c8b6.csv",
"status": 1
}
POST
Send SMS
{{multitexter_base_url}}/app/sendsms
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"country_code": 180,
"forcednd": 1,
"listids": "",
"message": "hello",
"message_type": 1,
"recipients": "2347025991279,2348025991279",
"sender_name": "test seun",
"source": "web"
}
Example
Success - Block otp message content
Request
Postman CLI
postman request POST '{{local}}/app/sendsms' \
 --body '{
"country_code": 180,
"forcednd": 1,
"listids": "",
"message": "hello otp, i am sending",
"message_type": 1,
"recipients": "2348095991279",
"sender_name": "test seun",
"source": "web"
}'
200 OK
Response
Body
Headers (9)
View More
json
{
"status": -3,
"msg": "Your account has been suspended for sending sensitive content. Contact support with your KYC details at efcc@multitexter.com"
}
POST
Send SMS Copy
{{multitexter_base_url}}/app/sendsms
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
json
{
"country_code": 180,
"forcednd": 1,
"listids": "",
"message": "hello",
"message_type": 1,
"recipients": "2347025991279",
"sender_name": "test seun",
"source": "web"
}
Example
Success - Block otp message content
Request
Postman CLI
postman request POST '{{local}}/app/sendsms' \
 --body '{
"country_code": 180,
"forcednd": 1,
"listids": "",
"message": "hello otp, i am sending",
"message_type": 1,
"recipients": "2348095991279",
"sender_name": "test seun",
"source": "web"
}'
200 OK
Response
Body
Headers (9)
View More
json
{
"status": -3,
"msg": "Your account has been suspended for sending sensitive content. Contact support with your KYC details at efcc@multitexter.com"
}
POST
Send SMS (more than 100)
{{local}}/app/sendsms
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
raw (json)
View More
json
{
"country_code": 180,
"forcednd": 1,
"listids": "",
"message": "truecall",
"message_type": 1,
"recipients": "2347025991279,+2347032413096,2347032723954,2347032886655,2347033346591,2347037609912,2347038540845,2347039645934,2347039813758,2347063400026,2347065548566,2347065708108,2347068000028,2348032785599,2348032883369,2348032892536,2348034018902,2348034018942,2348035070748,2348035864777,2348035946132,2348035997376,2348036022364,2348036043876,2348036244239,2348036317155,2348036355057,2348036358286,2348036381152,2348037631519,2348038476446,2348038962061,2348039377874,2348060291087,2348060653164,2348062212550,2348063112521,2348064610044,2348065339469,2348065604465,2348066598894,2348069536204,2348100497864,2348103544742,2348106322830,2348107213655,2348131957115,2348132323086,2348134609531,2348134881125,2348135583575,2348136393982,2348136660953,2348138789773,2348160306546,2348160353994,2348160726506,2348161534000,2348161612971,2348162997636,2348165485127,2348169126327,2349033472589,2349033749912,2349033935597,2349061323519,2349065589367,2347058308483,2348051552531,2348052967352,2348057646556,2348072344137,2348073505003,2348078831400,2348079462245,2348111764539,2348113632991,2348117675631,2348118171104,2349057967048,2349158208144,2347082769591,2347083532880,2347084413083,2348022167278,2348022674745,2348022694223,2348024583947,2348025245891,2348025952444,2348026362936,2348027897616,2348082108812,2348083502314,2348088109236,2348122667767,2348123103883,2349029455794,2349043241711,2349043683215,2349049926082,2349075955935,2348093512860,2348094029209,2348094487151,2348095317885,2348175665882,2348180692181,2348181103587,2348183278517,2348183842347,2348184569457,2349080138862,2349091612526,2349097070672",
"sender_name": "testseun",
"source": "web"
}
Register /sender
Add folder description…

﻿

Authorization
Bearer Token
This folder is using an authorization helper from collection Multitexter
POST
Register a sender
{{multitexter_base_url}}/app/register-sender
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
form-data
sender_name
tester
company_name
testcompany
cac_number
testcac
business_nature
testbusiness
service_description
testservice
sample_message
testmessage
cac_doc
/Users/user/Downloads/BRAND_IMAGE-removebg-preview_1024x1024.png
licence_doc
/Users/user/Downloads/BAMBOO -DUE DILIGENCE CHECKLIST (2) Filled.pdf
Example
Register a sender-Validation errors
Request
Postman CLI
postman request POST '{{local}}/app/register-sender' \
 --body '{
"sender_name":"r"
}'
200 OK
Response
Body
Headers (10)
View More
json
{
"status": -2,
"msg": "Use Three letter Sender IDs or more\n\rThe company name field is required.\n\rThe business nature field is required.\n\rThe service description field is required.\n\rThe sample message field is required."
}
PATCH
Update Pending SenderName
{{multitexter_base_url}}/app/update-sender/:sender_id
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Path Variables
sender_id
15606
Body
form-data
sender_name
tester
company_name
testcompany
cac_number
testcac
business_nature
testbusiness
service_description
testservice
sample_message
testmessage
cac_doc
/Users/user/Downloads/7cd20a4c86ea9a82aac32b3986eb271b.jpeg
licence_doc
/Users/user/Downloads/BAMBOO -DUE DILIGENCE CHECKLIST (2) Filled.pdf
Example
Register a sender-Validation errors
Request
Postman CLI
postman request POST '{{local}}/app/register-sender' \
 --body '{
"sender_name":"r"
}'
200 OK
Response
Body
Headers (10)
View More
json
{
"status": -2,
"msg": "Use Three letter Sender IDs or more\n\rThe company name field is required.\n\rThe business nature field is required.\n\rThe service description field is required.\n\rThe sample message field is required."
}
Contacts
Add folder description…

﻿

Authorization
Bearer Token
This folder is using an authorization helper from collection Multitexter
POST
Upload Contacts
{{local}}/app/contacts/upload
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Body
form-data
contact_file
GET
View Contacts List
{{local}}/app/contacts/contactlist
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Example
View Contacts List
Request
Postman CLI
postman request '{{local}}/app/contacts/contactlist'
200 OK
Response
Body
Headers (10)
json
{
"data": [],
"total": 0,
"page": 1,
"rows": 30,
"status": 1
}
POST
View contact count
{{local}}/app/contacts-count/1
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
GET
View a contact
{{local}}/app/contacts/1
Add request description…

﻿

Authorization
Bearer Token
This request is using an authorization helper from collection Multitexter
Example
View a contact
Request
Postman CLI
postman request '{{local}}/app/contacts/1'
200 OK
Response
Body
Headers (10)
json
{
"data": [],
"total": 0,
"page": 1,
"rows": 30,
"status": 1
}
