using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace CanvixLauncher;

internal sealed class EditorWindow : Form
{
    private readonly WebView2 _view = new() { Dock = DockStyle.Fill };
    internal EditorWindow()
    {
        Text = "Ranva by Rainy";
        WindowState = FormWindowState.Maximized;
        MinimumSize = new Size(850, 600);
        Controls.Add(_view);
    }

    internal async Task OpenAsync(string origin)
    {
        var profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "Ranva by Rainy", "Editor");
        Directory.CreateDirectory(profile);
        try
        {
            var environment = await CoreWebView2Environment.CreateAsync(null, profile);
            await _view.EnsureCoreWebView2Async(environment);
        }
        catch (WebView2RuntimeNotFoundException)
        {
            throw new InvalidOperationException("Microsoft Edge WebView2 Runtime суулгана уу. https://developer.microsoft.com/microsoft-edge/webview2/");
        }
        var web = _view.CoreWebView2;
        web.Settings.IsStatusBarEnabled = false;
        web.Settings.AreHostObjectsAllowed = false;
        web.Settings.IsWebMessageEnabled = false;
        web.NavigationStarting += (_, e) =>
        {
            if (!Uri.TryCreate(e.Uri, UriKind.Absolute, out var uri) ||
                uri.GetLeftPart(UriPartial.Authority) != origin)
            {
                e.Cancel = true;
                External(e.Uri);
            }
        };
        web.NewWindowRequested += (_, e) =>
        {
            e.Handled = true;
            External(e.Uri);
        };
        web.NavigationCompleted += (_, e) =>
        {
            if (!e.IsSuccess && e.WebErrorStatus != CoreWebView2WebErrorStatus.OperationCanceled &&
                MessageBox.Show(this, "Засварлагч ачаалж чадсангүй. Дахин оролдох уу?", Text,
                    MessageBoxButtons.RetryCancel) == DialogResult.Retry) web.Reload();
        };
        web.Navigate(origin + "/?ranva=desktop");
    }

    internal async Task VerifyDashboardAsync()
    {
        for (int n = 0; n < 60; n++)
        {
            await Task.Delay(500);
            if (await _view.CoreWebView2.ExecuteScriptAsync("!!document.querySelector('[data-testid=new-blank-design]')") == "true") return;
        }
        throw new InvalidOperationException("Засварлагчийн цонх ачаалсангүй.");
    }

    private static void External(string url)
    {
        if (!Uri.TryCreate(url, UriKind.Absolute, out var uri) ||
            uri.Scheme is not ("https" or "mailto" or "tel")) return;
        try { System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo(uri.AbsoluteUri) { UseShellExecute = true }); }
        catch (System.ComponentModel.Win32Exception) { MessageBox.Show("Холбоосыг нээх программ олдсонгүй."); }
    }
}
