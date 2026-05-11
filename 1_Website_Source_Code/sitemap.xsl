<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">

  <xsl:output method="html" encoding="UTF-8" indent="yes" />

  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>TechHub – XML Sitemap</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f8fafc; color: #334155; line-height: 1.6;
          }
          .header {
            background: #0f172a; color: #fff; padding: 40px 24px;
            text-align: center;
          }
          .header h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 8px; }
          .header p  { color: rgba(255,255,255,.6); font-size: .95rem; }
          .header .count {
            display: inline-block; margin-top: 12px; padding: 4px 16px;
            background: #0ea5e9; border-radius: 20px; font-size: .85rem;
            font-weight: 600; color: #fff;
          }
          .container { max-width: 960px; margin: 32px auto; padding: 0 24px; }
          table {
            width: 100%; border-collapse: collapse; background: #fff;
            border-radius: 12px; overflow: hidden;
            box-shadow: 0 4px 20px rgba(15,23,42,.06);
          }
          thead th {
            background: #e2e8f0; text-align: left; padding: 14px 20px;
            font-size: .8rem; text-transform: uppercase; letter-spacing: 1px;
            color: #64748b; font-weight: 600;
          }
          tbody td { padding: 14px 20px; border-bottom: 1px solid #f1f5f9; font-size: .9rem; }
          tbody tr:last-child td { border-bottom: none; }
          tbody tr:hover { background: #f8fafc; }
          a { color: #0ea5e9; text-decoration: none; }
          a:hover { text-decoration: underline; }
          .priority {
            display: inline-block; padding: 2px 10px; border-radius: 10px;
            font-size: .8rem; font-weight: 600;
          }
          .footer {
            text-align: center; padding: 32px 24px; font-size: .8rem; color: #94a3b8;
          }
          .footer a { color: #64748b; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>TechHub XML Sitemap</h1>
          <p>This sitemap is used by search engines to discover and index pages on this website.</p>
          <span class="count">
            <xsl:value-of select="count(sitemap:urlset/sitemap:url)" /> URLs
          </span>
        </div>
        <div class="container">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>URL</th>
                <th>Last Modified</th>
                <th>Change Freq</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <xsl:sort select="sitemap:priority" order="descending" data-type="number" />
                <tr>
                  <td><xsl:value-of select="position()" /></td>
                  <td>
                    <a href="{sitemap:loc}">
                      <xsl:value-of select="sitemap:loc" />
                    </a>
                  </td>
                  <td><xsl:value-of select="sitemap:lastmod" /></td>
                  <td><xsl:value-of select="sitemap:changefreq" /></td>
                  <td>
                    <span class="priority">
                      <xsl:value-of select="sitemap:priority" />
                    </span>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
        <div class="footer">
          <p>Generated for <a href="https://techhub.co.uk">TechHub</a> · Conforms to <a href="https://www.sitemaps.org/protocol.html">Sitemaps.org Protocol 0.9</a></p>
        </div>
      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
