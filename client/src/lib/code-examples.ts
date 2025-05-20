// Sample JavaScript code with highlighting classes for the preview
export const javascriptExample = `<span class="code-line"><span class="text-editor-comment">// Theme Preview - JavaScript Example</span></span>
<span class="code-line"><span class="text-editor-comment">/**</span></span>
<span class="code-line"><span class="text-editor-comment"> * This is a sample JavaScript file to demonstrate syntax highlighting</span></span>
<span class="code-line"><span class="text-editor-comment"> * with the selected theme colors.</span></span>
<span class="code-line"><span class="text-editor-comment"> */</span></span>
<span class="code-line"></span>
<span class="code-line"><span class="text-editor-keyword">import</span> <span class="text-editor-variable">React</span>, { <span class="text-editor-variable">useState</span>, <span class="text-editor-variable">useEffect</span> } <span class="text-editor-keyword">from</span> <span class="text-editor-string">'react'</span>;</span>
<span class="code-line"></span>
<span class="code-line"><span class="text-editor-comment">// Define constants</span></span>
<span class="code-line"><span class="text-editor-keyword">const</span> <span class="text-editor-variable">API_URL</span> = <span class="text-editor-string">'https://api.themes.dev/v1'</span>;</span>
<span class="code-line"><span class="text-editor-keyword">const</span> <span class="text-editor-variable">MAX_THEMES</span> = <span class="text-editor-number">100</span>;</span>
<span class="code-line"></span>
<span class="code-line"><span class="text-editor-keyword">class</span> <span class="text-editor-type">ThemeManager</span> {</span>
<span class="code-line">  <span class="text-editor-function">constructor</span>(<span class="text-editor-variable">initialTheme</span>) {</span>
<span class="code-line">    <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">currentTheme</span> = <span class="text-editor-variable">initialTheme</span>;</span>
<span class="code-line">    <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">isDarkMode</span> = <span class="text-editor-keyword">true</span>;</span>
<span class="code-line">    <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">themeList</span> = [];</span>
<span class="code-line">  }</span>
<span class="code-line"></span>
<span class="code-line">  <span class="text-editor-function">async</span> <span class="text-editor-function">fetchThemes</span>() {</span>
<span class="code-line">    <span class="text-editor-keyword">try</span> {</span>
<span class="code-line">      <span class="text-editor-keyword">const</span> <span class="text-editor-variable">response</span> = <span class="text-editor-keyword">await</span> <span class="text-editor-variable">fetch</span>(\`\${<span class="text-editor-variable">API_URL</span>}/themes\`);</span>
<span class="code-line">      <span class="text-editor-keyword">const</span> <span class="text-editor-variable">data</span> = <span class="text-editor-keyword">await</span> <span class="text-editor-variable">response</span>.<span class="text-editor-function">json</span>();</span>
<span class="code-line">      <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">themeList</span> = <span class="text-editor-variable">data</span>.<span class="text-editor-variable">themes</span>.<span class="text-editor-function">slice</span>(<span class="text-editor-number">0</span>, <span class="text-editor-variable">MAX_THEMES</span>);</span>
<span class="code-line">      <span class="text-editor-keyword">return</span> <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">themeList</span>;</span>
<span class="code-line">    } <span class="text-editor-keyword">catch</span> (<span class="text-editor-variable">error</span>) {</span>
<span class="code-line">      <span class="text-editor-function">console</span>.<span class="text-editor-function">error</span>(<span class="text-editor-string">'Error fetching themes:'</span>, <span class="text-editor-variable">error</span>);</span>
<span class="code-line">      <span class="text-editor-keyword">throw</span> <span class="text-editor-keyword">new</span> <span class="text-editor-type">Error</span>(<span class="text-editor-string">'Failed to load themes'</span>);</span>
<span class="code-line">    }</span>
<span class="code-line">  }</span>
<span class="code-line"></span>
<span class="code-line">  <span class="text-editor-function">toggleMode</span>() {</span>
<span class="code-line">    <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">isDarkMode</span> = !<span class="text-editor-keyword">this</span>.<span class="text-editor-variable">isDarkMode</span>;</span>
<span class="code-line">    <span class="text-editor-keyword">return</span> <span class="text-editor-keyword">this</span>.<span class="text-editor-variable">isDarkMode</span> ? <span class="text-editor-string">'dark'</span> : <span class="text-editor-string">'light'</span>;</span>
<span class="code-line">  }</span>
<span class="code-line">}</span>
<span class="code-line"></span>
<span class="code-line"><span class="text-editor-comment">// React Component Example</span></span>
<span class="code-line"><span class="text-editor-keyword">function</span> <span class="text-editor-function">ThemePreview</span>({ <span class="text-editor-variable">theme</span>, <span class="text-editor-variable">onExport</span> }) {</span>
<span class="code-line">  <span class="text-editor-keyword">const</span> [<span class="text-editor-variable">activeTab</span>, <span class="text-editor-variable">setActiveTab</span>] = <span class="text-editor-function">useState</span>(<span class="text-editor-string">'javascript'</span>);</span>
<span class="code-line">  <span class="text-editor-keyword">const</span> [<span class="text-editor-variable">loading</span>, <span class="text-editor-variable">setLoading</span>] = <span class="text-editor-function">useState</span>(<span class="text-editor-keyword">false</span>);</span>
<span class="code-line"></span>
<span class="code-line">  <span class="text-editor-function">useEffect</span>(() => {</span>
<span class="code-line">    <span class="text-editor-comment">// Apply theme changes when theme prop changes</span></span>
<span class="code-line">    <span class="text-editor-function">document</span>.<span class="text-editor-function">documentElement</span>.<span class="text-editor-variable">setAttribute</span>(<span class="text-editor-string">'data-theme'</span>, <span class="text-editor-variable">theme</span>.<span class="text-editor-variable">id</span>);</span>
<span class="code-line">  }, [<span class="text-editor-variable">theme</span>]);</span>
<span class="code-line"></span>
<span class="code-line">  <span class="text-editor-keyword">const</span> <span class="text-editor-function">handleExport</span> = <span class="text-editor-keyword">async</span> () => {</span>
<span class="code-line">    <span class="text-editor-variable">setLoading</span>(<span class="text-editor-keyword">true</span>);</span>
<span class="code-line">    <span class="text-editor-keyword">try</span> {</span>
<span class="code-line">      <span class="text-editor-keyword">await</span> <span class="text-editor-variable">onExport</span>(<span class="text-editor-variable">theme</span>.<span class="text-editor-variable">id</span>);</span>
<span class="code-line">      <span class="text-editor-function">alert</span>(<span class="text-editor-string">'Theme exported successfully!'</span>);</span>
<span class="code-line">    } <span class="text-editor-keyword">catch</span> (<span class="text-editor-variable">error</span>) {</span>
<span class="code-line">      <span class="text-editor-function">console</span>.<span class="text-editor-function">error</span>(<span class="text-editor-string">'Export failed:'</span>, <span class="text-editor-variable">error</span>);</span>
<span class="code-line">    } <span class="text-editor-keyword">finally</span> {</span>
<span class="code-line">      <span class="text-editor-variable">setLoading</span>(<span class="text-editor-keyword">false</span>);</span>
<span class="code-line">    }</span>
<span class="code-line">  };</span>
<span class="code-line"></span>
<span class="code-line">  <span class="text-editor-keyword">return</span> (</span>
<span class="code-line">    <span class="text-editor-operator">&lt;</span><span class="text-editor-type">div</span> <span class="text-editor-variable">className</span>=<span class="text-editor-string">"theme-preview"</span><span class="text-editor-operator">&gt;</span></span>
<span class="code-line">      <span class="text-editor-operator">&lt;</span><span class="text-editor-type">h2</span><span class="text-editor-operator">&gt;</span>{<span class="text-editor-variable">theme</span>.<span class="text-editor-variable">name</span>}<span class="text-editor-operator">&lt;</span>/<span class="text-editor-type">h2</span><span class="text-editor-operator">&gt;</span></span>
<span class="code-line">      <span class="text-editor-operator">&lt;</span><span class="text-editor-type">button</span> <span class="text-editor-variable">onClick</span>={<span class="text-editor-variable">handleExport</span>} <span class="text-editor-variable">disabled</span>={<span class="text-editor-variable">loading</span>}<span class="text-editor-operator">&gt;</span></span>
<span class="code-line">        {<span class="text-editor-variable">loading</span> ? <span class="text-editor-string">'Exporting...'</span> : <span class="text-editor-string">'Export Theme'</span>}</span>
<span class="code-line">      <span class="text-editor-operator">&lt;</span>/<span class="text-editor-type">button</span><span class="text-editor-operator">&gt;</span></span>
<span class="code-line">    <span class="text-editor-operator">&lt;</span>/<span class="text-editor-type">div</span><span class="text-editor-operator">&gt;</span></span>
<span class="code-line">  );</span>
<span class="code-line">}</span>`;

// Additional language examples can be added here if needed
export const pythonExample = `# Python example code`;
export const htmlExample = `<!-- HTML example code -->`;
export const cssExample = `/* CSS example code */`;
