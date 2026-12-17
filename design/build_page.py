import os
HERE=os.path.dirname(os.path.abspath(__file__))
import sys,re
name,title,h,kind=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4]  # kind: portal|admin
active=sys.argv[5]
body=open(os.path.join(HERE,'parts',name+'.html')).read()
script_path=os.path.join(HERE,'parts',name+'.js')
import os
js=open(script_path).read() if os.path.exists(script_path) else "class Component extends DCLogic {\nrenderVals() { return {}; }\n}"
head=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
<style>
body{{margin:0;font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:#F2F1FB}}
a{{color:#1523A2}}a:hover{{color:#0E1880}}
.serif{{font-family:'Instrument Serif',Georgia,serif;font-weight:400}}
summary::-webkit-details-marker{{display:none}}
input,select,button,textarea{{font-family:inherit}}
.t{{border-collapse:separate;border-spacing:0;overflow:clip}}
.t th,.t td{{border-bottom:1px solid #ECECF6;padding:12px 16px;text-align:left;vertical-align:middle}}
.t tbody tr:last-child td,.t tbody tr:last-child th{{border-bottom:none}}
.tp th,.tp td{{padding:10px 8px}}.tp th:first-child,.tp td:first-child{{padding-left:16px}}
</style>
</helmet>
'''
def navlink(href,label,key,badge=None,dark=False):
    on = key==active
    if dark:
        st = 'font-weight: 700; color: #17193A; background: #EED28D;' if on else 'color: #C9CAE3;'
    else:
        st = 'font-weight: 700; background: #E6E7F8; color: #1523A2;' if on else 'font-weight: 500; color: #3B3E5E;'
    b = f'<span style="margin-left: auto; font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 99px; background: {"#17193A" if (dark and on) else "#EED28D"}; color: {"#EED28D" if (dark and on) else "#17193A"}">{badge}</span>' if badge else ''
    return f'<a href="{href}" style="height: 44px; padding: 0 14px; border-radius: 12px; display: flex; align-items: center; gap: 8px; font-size: 14px; text-decoration: none; {st}">{label}{b}</a>'
gem='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#EED28D" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z"></path><path d="M2 9h20M12 21L8 9l4-6 4 6z"></path></svg>'
if kind=='portal':
    shell_top=f'''<div style="min-height: {h}px; background: #F2F1FB; color: #17193A">
<header style="background: #17193A">
<div style="max-width: 1280px; margin: 0 auto; padding: 0 32px; box-sizing: border-box; height: 72px; display: flex; align-items: center; justify-content: space-between; gap: 16px">
<a href="SiteHome2.dc.html" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #FFFFFF">{gem}<span style="font-weight: 700; font-size: 18px; letter-spacing: 0.04em">CAGS</span><span style="font-size: 13px; color: #EED28D">Hub</span></a>
<div style="display: flex; align-items: center; gap: 14px"><a href="SiteHome2.dc.html" style="color: #C9CAE3; font-size: 14px; text-decoration: none; padding: 12px 4px">Website</a><a href="SiteHubNotifications.dc.html" aria-label="Notifications, 4 unread" style="position: relative; width: 44px; height: 44px; box-sizing: border-box; border-radius: 99px; border: 1px solid #4A4D7A; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"></path><path d="M10 20a2 2 0 0 0 4 0"></path></svg><span style="position: absolute; top: -4px; right: -4px; min-width: 20px; height: 20px; padding: 0 5px; box-sizing: border-box; border-radius: 99px; background: #EED28D; color: #17193A; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center">4</span></a><details{" open" if active=="account" else ""} style="position: relative"><summary aria-label="Account menu" style="list-style: none; cursor: pointer; width: 44px; height: 44px; border-radius: 99px; background: #EED28D; color: #17193A; font-weight: 700; display: flex; align-items: center; justify-content: center">KF</summary>
<div style="position: absolute; right: 0; top: 54px; z-index: 20; width: 250px; background: #FFFFFF; color: #17193A; border-radius: 16px; box-shadow: 0 20px 50px rgba(23,25,58,0.25); padding: 8px; display: flex; flex-direction: column; gap: 2px">
<div style="padding: 10px 12px 12px; border-bottom: 1px solid #ECECF6; margin-bottom: 4px"><div style="font-weight: 700">Kavindi Fernando</div><div style="font-size: 13px; color: #555874">CAGS-0142 · kavindi@example.com</div></div>
<a href="SiteHubAccount.dc.html" style="height: 42px; padding: 0 12px; border-radius: 10px; display: flex; align-items: center; font-size: 14px; color: #17193A; text-decoration: none">Edit profile</a>
<a href="SiteHubAccount.dc.html#password" style="height: 42px; padding: 0 12px; border-radius: 10px; display: flex; align-items: center; font-size: 14px; color: #17193A; text-decoration: none">Change password</a>
<a href="SiteHubAccount.dc.html#alerts" style="height: 42px; padding: 0 12px; border-radius: 10px; display: flex; align-items: center; font-size: 14px; color: #17193A; text-decoration: none">Notification settings</a>
<a href="SiteLogin.dc.html" style="height: 42px; padding: 0 12px; border-radius: 10px; display: flex; align-items: center; font-size: 14px; color: #991B1B; text-decoration: none; border-top: 1px solid #ECECF6; margin-top: 4px">Log out</a>
</div>
</details></div>
</div>
</header>
<div style="max-width: 1280px; margin: 0 auto; padding: 28px 32px 64px; box-sizing: border-box; display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-start">
<aside style="flex: 1 1 240px; max-width: 280px; display: flex; flex-direction: column; gap: 16px">
<nav style="background: #FFFFFF; border-radius: 22px; padding: 14px; display: flex; flex-direction: column; gap: 2px">
<div style="padding: 8px 12px 14px; border-bottom: 1px solid #ECECF6; margin-bottom: 8px"><div style="font-weight: 700">Kavindi Fernando</div><div style="font-size: 13px; color: #555874">Student ID <b style="color: #1523A2">CAGS-0142</b></div></div>
{navlink("SiteProfile.dc.html","Dashboard","profile")}
{navlink("SitePortalCourses.dc.html","Courses","courses")}
{navlink("SiteEnrolledCourse.dc.html","My classes","classes")}
{navlink("SiteHubAttendance.dc.html","Attendance","attendance")}
{navlink("SiteHubResults.dc.html","Results &amp; reports","results")}
{navlink("SiteHubPayments.dc.html","Payments","payments")}
{navlink("SiteHubNotifications.dc.html","Notifications","notif","4")}
</nav>
<section aria-label="My attendance QR" style="background: #FFFFFF; border-radius: 22px; padding: 16px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center">
<div style="font-size: 12px; font-weight: 700; letter-spacing: 0.1em; color: #1523A2">MY ATTENDANCE QR</div>
<div style="padding: 8px; border-radius: 14px; border: 1px solid #ECECF6; line-height: 0"><svg width="132" height="132" viewBox="-2 -2 29 29" role="img" aria-label="Attendance QR code for CAGS-0142" shape-rendering="crispEdges"><rect x="-2" y="-2" width="29" height="29" fill="#FFFFFF"></rect><path d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM16 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM21 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM9 1h1v1h-1zM10 1h1v1h-1zM11 1h1v1h-1zM12 1h1v1h-1zM14 1h1v1h-1zM15 1h1v1h-1zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM12 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM12 3h1v1h-1zM15 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM21 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM9 6h1v1h-1zM10 6h1v1h-1zM11 6h1v1h-1zM13 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM11 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM0 9h1v1h-1zM2 9h1v1h-1zM3 9h1v1h-1zM4 9h1v1h-1zM6 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM18 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM24 9h1v1h-1zM0 10h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM8 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM4 11h1v1h-1zM8 11h1v1h-1zM9 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM16 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM21 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM3 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM7 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM0 13h1v1h-1zM2 13h1v1h-1zM5 13h1v1h-1zM6 13h1v1h-1zM8 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM13 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM0 14h1v1h-1zM1 14h1v1h-1zM2 14h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM9 14h1v1h-1zM11 14h1v1h-1zM13 14h1v1h-1zM14 14h1v1h-1zM17 14h1v1h-1zM18 14h1v1h-1zM23 14h1v1h-1zM0 15h1v1h-1zM1 15h1v1h-1zM3 15h1v1h-1zM6 15h1v1h-1zM9 15h1v1h-1zM10 15h1v1h-1zM11 15h1v1h-1zM13 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM23 15h1v1h-1zM1 16h1v1h-1zM3 16h1v1h-1zM4 16h1v1h-1zM5 16h1v1h-1zM6 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM20 16h1v1h-1zM21 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM9 17h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM12 17h1v1h-1zM14 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM19 17h1v1h-1zM22 17h1v1h-1zM0 18h1v1h-1zM1 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM11 18h1v1h-1zM15 18h1v1h-1zM18 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM15 19h1v1h-1zM18 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM24 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM12 20h1v1h-1zM13 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h1v1h-1zM3 21h1v1h-1zM4 21h1v1h-1zM6 21h1v1h-1zM8 21h1v1h-1zM9 21h1v1h-1zM12 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM19 21h1v1h-1zM20 21h1v1h-1zM0 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM20 22h1v1h-1zM21 22h1v1h-1zM23 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM16 23h1v1h-1zM19 23h1v1h-1zM22 23h1v1h-1zM0 24h1v1h-1zM1 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM9 24h1v1h-1zM13 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM24 24h1v1h-1z" fill="#17193A"></path></svg></div>
<div style="font-size: 12px; color: #555874; line-height: 1.5">Show this at the class gate</div>
<a href="#" style="width: 100%; height: 40px; box-sizing: border-box; border-radius: 99px; background: #1523A2; color: #FFFFFF; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center; text-decoration: none">Download QR</a>
</section>
</aside>
<main style="flex: 999 1 560px; min-width: 0; display: flex; flex-direction: column; gap: 20px">
'''
    shell_bottom='</main>\n</div>\n</div>\n'
elif kind=='staff':
    shell_top=f'''<div style="min-height: {h}px; background: #F2F1FB; color: #17193A; display: flex; flex-wrap: wrap">
<nav style="flex: 1 1 232px; box-sizing: border-box; background: #17193A; padding: 24px 16px; display: flex; flex-direction: column; gap: 4px">
<div style="display: flex; align-items: center; gap: 10px; padding: 0 8px 22px; color: #FFFFFF">{gem}<div><div style="font-weight: 700">CAGS</div><div style="font-size: 12px; color: #C9CAE3">Staff panel</div></div></div>
{navlink("SiteStaffDashboard.dc.html","Dashboard","sdash",dark=True)}
{navlink("SiteGateScanner.dc.html","QR gate scanner","gate",dark=True)}
{navlink("SiteStaffSubmit.dc.html","Submit for approval","submit",dark=True)}
{navlink("SiteStaffRequests.dc.html","My requests","req","3",dark=True)}
{navlink("SiteStaffLogin.dc.html","Log out","out",dark=True)}
<div style="margin-top: auto; padding: 12px; border-radius: 12px; background: #262950; color: #C9CAE3; font-size: 12px; line-height: 1.5">Signed in as <b style="color: #FFFFFF">Nimal · Lecturer</b><br>Changes you make wait for admin approval.</div>
</nav>
<main style="flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 32px; display: flex; flex-direction: column; gap: 22px">
'''
    shell_bottom='</main>\n</div>\n'
else:
    shell_top=f'''<div style="min-height: {h}px; background: #F2F1FB; color: #17193A; display: flex; flex-wrap: wrap">
<nav style="flex: 1 1 232px; box-sizing: border-box; background: #17193A; padding: 24px 16px; display: flex; flex-direction: column; gap: 4px">
<div style="display: flex; align-items: center; gap: 10px; padding: 0 8px 22px; color: #FFFFFF">{gem}<div><div style="font-weight: 700">CAGS</div><div style="font-size: 12px; color: #C9CAE3">Admin panel</div></div></div>
{navlink("SiteAdminDashboard.dc.html","Dashboard","dash",dark=True)}
{navlink("SiteAdminApprovals.dc.html","Approvals","appr","6",dark=True)}
{navlink("SiteAdminRegistrations.dc.html","Registrations","reg","12",dark=True)}
{navlink("SiteAdminPayments.dc.html","Payments","pay","5",dark=True)}
{navlink("SiteAdminStudents.dc.html","Students","students",dark=True)}
{navlink("SiteAdminCourseContent.dc.html","Courses &amp; content","content",dark=True)}
{navlink("SiteAdminPracticalSlots.dc.html","Practical slots","slots",dark=True)}
{navlink("SiteAdminAssignments.dc.html","Assignments","asg",dark=True)}
{navlink("SiteAdminRecordings.dc.html","Recordings","rec",dark=True)}
{navlink("SiteAdminInstallments.dc.html","Installment plans","inst",dark=True)}
{navlink("SiteAdminStaff.dc.html","Staff accounts","staff",dark=True)}
{navlink("SiteAdminAttendance.dc.html","Attendance","att",dark=True)}
{navlink("SiteGateScanner.dc.html","QR gate scanner","gate",dark=True)}
</nav>
<main style="flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 32px; display: flex; flex-direction: column; gap: 22px">
'''
    shell_bottom='</main>\n</div>\n'
tail=f'''</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1280,"height":{h}}}}}'>
{js}
</script>
</body>
</html>
'''
open(os.path.join(HERE,'source',name+'.dc.html'),'w').write(head+shell_top+body+'\n'+shell_bottom+tail)
print('built',name)
