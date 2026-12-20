' Opens the portfolio. This script itself shows no window.
' Starts the site in one minimised terminal ("Portfolio server") if it is not running yet,
' waits until it answers, then opens it in the browser. Saved edits show up by themselves.
' To stop it, press Ctrl+C in the "Portfolio server" window or close it (or run stop-portfolio.bat).
Option Explicit

Dim sh, fso, dir, url, i, started, setup
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
dir = fso.GetParentFolderName(WScript.ScriptFullName)
sh.CurrentDirectory = dir
' The port is set in vite.config.ts.
url = "http://127.0.0.1:5200/"

Function Running()
  Dim http
  Running = False
  On Error Resume Next
  Set http = CreateObject("MSXML2.ServerXMLHTTP.6.0")
  http.setTimeouts 2000, 2000, 5000, 5000
  http.Open "GET", url, False
  http.Send
  If Err.Number = 0 Then
    If InStr(http.responseText, "<title>Alok Kumar Choubey") > 0 Then Running = True
  End If
  On Error GoTo 0
End Function

If Not Running() Then
  setup = ""
  If Not fso.FolderExists(dir & "\node_modules") Then setup = "npm install & "
  sh.Run "cmd /c start ""Portfolio server"" /min cmd /k ""echo The portfolio is running at " & url & " & echo Close this window to stop it. & echo. & " & setup & "node node_modules\vite\bin\vite.js""", 0, False
  started = False
  For i = 1 To 180
    WScript.Sleep 1000
    If Running() Then
      started = True
      Exit For
    End If
  Next
  If Not started Then
    MsgBox "The portfolio did not start. Open the ""Portfolio server"" window on the taskbar to see the error.", vbExclamation, "Portfolio"
    WScript.Quit 1
  End If
End If

sh.Run url
