window.__ModuleLoader__.load({
  id: '@local/dsh-session-date-folders',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    // The Host settings namespace for this bundle's row: the profile entry id
    // (`include:<patchId>`). Reading/writing config goes through this namespace.
    const NAMESPACE = 'include:session-date-folders'
    const VALUE_PATH = 'naming'

    // Shared copy. Kept inline so the client half has no extra files.
    const T = {
      navLabel: '会话文件夹',
      sectionTitle: '会话文件夹',
      sectionDesc: '每个会话第一次保存文件时，自动为它建一个文件夹，把该会话生成的文件放进去。这里设置文件夹的命名方式。',
      panelTitle: '会话文件夹命名方式',
      panelIntro:
        '每个会话第一次保存文件时，会自动建一个文件夹来放它的文件。下面选择文件夹用什么名字。',
      helpDate: '用会话第一次写文件时的本地日期和时间命名，例如 2026-11-25-19-37-04，一个会话一个文件夹，不会重名。',
      helpTitle: '用会话的标题命名，例如「修好登录跳转」，更方便辨认。标题为空时会自动退回按日期命名。',
      helpLimit: '从未写文件的会话不会创建空文件夹；如果两个会话名字相同，后一个会自动加上 -2、-3 区分。',
      cardTitle: '新建文件夹的名字',
      dateLabel: '按日期时间',
      dateExample: '例如 2026-11-25-19-37-04',
      titleLabel: '按会话标题',
      titleExample: '例如「修好登录跳转」',
      saving: '正在保存…',
      saved: '已保存 ✓',
      failed: '保存失败，请稍后再试',
      readOnly: '此设置当前为只读，无法从界面修改。',
      loading: '正在读取设置…',
      unavailable: '设置服务未连接到本页面，请在「插件」页面打开本插件来修改。',
      current: '当前：',
      menuRename: '重命名文件夹',
      menuOpenFolder: '打开会话文件夹',
      menuOpenFail: '打开文件夹失败',
      menuByTitle: '用会话标题命名',
      menuCustom: '自定义命名…',
      menuClearTitle: '取消标题命名（只保留日期）',
      menuFail: '重命名文件夹失败',
      dlgTitle: '重命名会话文件夹',
      dlgIntro: '给这个会话的文件夹起个名字。日期会自动保留在名字后面，例如「名字-日期」。',
      dlgNameLabel: '文件夹名字',
      dlgPlaceholder: '输入名字，或点下面用会话标题',
      dlgUseTitle: '用会话标题',
      dlgPreviewPrefix: '将改为：',
      dlgConfirm: '重命名',
      dlgCancel: '取消',
      dlgBusy: '正在重命名…',
      dlgEmpty: '名字不能为空',
      dlgFail: '重命名失败',
    }

    // ── Tiny shared store for the rename dialog (module-scoped) ────────────
    function createStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        get: () => state,
        set(next) { state = next; listeners.forEach((f) => f()) },
        subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
      }
    }
    const renameDialog = createStore({
      open: false, sessionId: '', title: '', datePrefix: '', name: '', busy: false, error: '',
    })
    function useRenameDialog() {
      const [, force] = React.useState(0)
      React.useEffect(() => renameDialog.subscribe(() => force((x) => x + 1)), [])
      return renameDialog.get()
    }
    const API_URL = '/session-date-folders/api'
    function postApi(payload) {
      return fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-dsh-plugin': 'session-date-folders' },
        body: JSON.stringify(payload),
      }).then(async (res) => {
        let data = {}
        try { data = await res.json() } catch (e) { /* ignore */ }
        if (!res.ok || !data || data.ok === false) throw new Error((data && data.error) || ('HTTP ' + (res && res.status)))
        return data
      })
    }
    function previewName(name, prefix) {
      const n = String(name || '').trim()
      if (n && prefix) return `${n}-${prefix}`
      return n || prefix || ''
    }
    async function openRenameDialog(sessionId, title) {
      const info = await postApi({ op: 'info', sessionId })
      renameDialog.set({
        open: true, sessionId,
        title: title || '',
        datePrefix: info.datePrefix || '',
        name: info.namePart || title || '',
        busy: false, error: '',
      })
    }

    // The modal, rendered in shell.overlay. Reads the shared store above.
    function RenameDialog() {
      const st = useRenameDialog()
      const [name, setName] = React.useState('')
      React.useEffect(() => { if (st.open) setName(st.name || '') }, [st.open, st.sessionId])
      if (!st.open) return null
      const close = () => renameDialog.set({ ...renameDialog.get(), open: false })
      const confirm = async () => {
        const clean = String(name || '').trim()
        if (!clean) { renameDialog.set({ ...renameDialog.get(), error: T.dlgEmpty }); return }
        renameDialog.set({ ...renameDialog.get(), busy: true, error: '' })
        try {
          await postApi({ op: 'rename', sessionId: st.sessionId, name: clean })
          renameDialog.set({ ...renameDialog.get(), open: false })
        } catch (e) {
          renameDialog.set({ ...renameDialog.get(), busy: false, error: (e && e.message) || T.dlgFail })
        }
      }
      const onKey = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); confirm() }
        else if (e.key === 'Escape') { e.preventDefault(); close() }
      }
      return h('div', {
        style: {
          position: 'fixed', inset: 0, zIndex: 1000, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.38)',
        },
        onMouseDown: (e) => { if (e.target === e.currentTarget) close() },
      },
      h('div', {
        role: 'dialog', 'aria-modal': 'true', 'aria-label': T.dlgTitle,
        style: {
          width: 'min(440px, 92vw)', background: 'var(--dsw-alias-surface, #fff)',
          color: 'var(--dsw-alias-text, #1d2129)',
          border: '1px solid var(--dsw-alias-border, #d5d9e0)', borderRadius: 16,
          padding: '20px 22px', display: 'flex', flexDirection: 'column', gap: 14,
          boxShadow: '0 12px 40px rgba(0,0,0,0.28)',
        },
      },
        h('div', { style: { fontWeight: 700, fontSize: 16 } }, T.dlgTitle),
        h('div', { style: { fontSize: 13, opacity: 0.75, lineHeight: 1.5 } }, T.dlgIntro),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
          h('div', { style: { fontSize: 12, fontWeight: 600, opacity: 0.8 } }, T.dlgNameLabel),
          h('input', {
            type: 'text', value: name, autoFocus: true, onKeyDown: onKey,
            placeholder: T.dlgPlaceholder,
            onChange: (e) => setName(e.target.value),
            style: {
              padding: '10px 12px', borderRadius: 10, fontSize: 14, font: 'inherit',
              border: '1px solid var(--dsw-alias-border, #d5d9e0)',
              background: 'var(--dsw-alias-surface, #fff)', color: 'inherit',
            },
          }),
          h('button', {
            type: 'button',
            onClick: () => setName(st.title || ''),
            style: {
              alignSelf: 'flex-start', padding: '5px 10px', borderRadius: 8, cursor: 'pointer',
              fontSize: 12, font: 'inherit', border: '1px solid var(--dsw-alias-border, #d5d9e0)',
              background: 'var(--dsw-alias-surface-weak, #f5f7fa)', color: 'inherit',
            },
          }, '「' + T.dlgUseTitle + '」'),
        ),
        h('div', { style: { fontSize: 12, opacity: 0.8 } },
          T.dlgPreviewPrefix, h('b', null, previewName(name, st.datePrefix))),
        st.error ? h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-danger, #d4380d)' } }, st.error) : null,
        h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 } },
          h('button', {
            type: 'button', onClick: close, disabled: st.busy,
            style: {
              padding: '8px 16px', borderRadius: 10, cursor: st.busy ? 'default' : 'pointer',
              font: 'inherit', fontSize: 14, border: '1px solid var(--dsw-alias-border, #d5d9e0)',
              background: 'var(--dsw-alias-surface, #fff)', color: 'inherit',
            },
          }, T.dlgCancel),
          h('button', {
            type: 'button', onClick: confirm, disabled: st.busy,
            style: {
              padding: '8px 16px', borderRadius: 10, cursor: st.busy ? 'default' : 'pointer',
              font: 'inherit', fontSize: 14, fontWeight: 600,
              border: '1px solid var(--dsw-alias-accent, #2b5fd9)',
              background: 'var(--dsw-alias-accent, #2b5fd9)', color: '#fff',
            },
          }, st.busy ? T.dlgBusy : T.dlgConfirm),
        ),
      ))
    }

    /** True when the snapshot carries a usable config value. */
    function namingOf(value) {
      return value && value.naming === 'title' ? 'title' : 'date'
    }

    // ── Shared presentational parts ────────────────────────────────────────

    function StatusLine(props) {
      const { saving, failed } = props
      if (failed) {
        return h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-danger, #d4380d)' } }, T.failed)
      }
      if (saving) return h('span', { style: { fontSize: 12, opacity: 0.7 } }, T.saving)
      return h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-positive, #237804)' } }, T.saved)
    }

    function BigChoice(props) {
      const { emoji, title, example, active, disabled, onClick } = props
      return h('button', {
        type: 'button',
        role: 'radio',
        'aria-checked': active ? 'true' : 'false',
        disabled,
        onClick,
        style: {
          display: 'flex', alignItems: 'center', gap: 12, flex: '1 1 220px',
          padding: '14px 16px', borderRadius: 14, textAlign: 'left', font: 'inherit',
          cursor: disabled ? 'default' : 'pointer', minHeight: 62,
          border: active
            ? '2px solid var(--dsw-alias-accent, #2b5fd9)'
            : '2px solid var(--dsw-alias-border, #d5d9e0)',
          background: active
            ? 'var(--dsw-alias-accent-weak, #eaf1ff)'
            : 'var(--dsw-alias-surface, #ffffff)',
          color: 'var(--dsw-alias-text, #1d2129)',
        },
      },
        h('span', { 'aria-hidden': true, style: { fontSize: 28, lineHeight: 1 } }, emoji),
        h('span', { style: { display: 'flex', flexDirection: 'column', gap: 3 } },
          h('span', { style: { fontWeight: 700, fontSize: 15 } }, title),
          h('span', { style: { fontSize: 12, opacity: 0.7 } }, example),
        ),
        active
          ? h('span', { 'aria-hidden': true, style: { marginLeft: 'auto', fontSize: 18 } }, '✓')
          : null)
    }

    // ── Page panel: uses the owner-supplied ConfigPageForm { state, mutate } ─
    //
    // `props.form` is provided by the Plugins page for this bundle's config slot.
    //   form.state  → ConfigFormSnapshot { status, value, writable, ... }
    //   form.mutate → (ops[], expectedRevision?) => Promise<boolean>
    // The page re-renders this component whenever `state` changes, so we read
    // straight from the prop (no local subscription needed).

    function PagePanel(props) {
      const form = props && props.form
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const [touched, setTouched] = React.useState(false)

      if (!form || !form.state) {
        return h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.unavailable)
      }

      const state = form.state
      if (state.status === 'loading') {
        return h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.loading)
      }
      if (state.status === 'unavailable') {
        return h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.unavailable)
      }

      const naming = namingOf(state.value)
      const writable = state.writable === true
      const disabled = saving || !writable

      const choose = async (next) => {
        if (!form || saving || !writable) return
        setTouched(true)
        setFailed(false)
        setSaving(true)
        try {
          const ok = await form.mutate([{ op: 'set', path: [VALUE_PATH], value: next }])
          if (ok === false) setFailed(true)
        } catch (e) {
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 14, padding: '6px 0' } },
        h('div', { style: { fontWeight: 700, fontSize: 16 } }, T.panelTitle),
        h('div', { style: { fontSize: 13, opacity: 0.8, lineHeight: 1.5 } }, T.panelIntro),
        h('div', {
          role: 'radiogroup', 'aria-label': T.panelTitle,
          style: { display: 'flex', gap: 12, flexWrap: 'wrap' },
        },
          h(BigChoice, {
            emoji: '📅', title: T.dateLabel, example: T.dateExample,
            active: naming === 'date', disabled, onClick: () => choose('date'),
          }),
          h(BigChoice, {
            emoji: '📝', title: T.titleLabel, example: T.titleExample,
            active: naming === 'title', disabled, onClick: () => choose('title'),
          }),
        ),
        !writable ? h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-danger, #d4380d)' } }, T.readOnly) : null,
        touched ? h(StatusLine, { saving, failed }) : null)
    }

    // ── Dock card: reads/writes through the shared `configForms` service ─────
    //
    // The composer dock receives no owner form, so we resolve the same form the
    // Plugins page uses via ctx.configForms.get(NAMESPACE), and subscribe to it.

    function useConfigForm(ctx) {
      const [snap, setSnap] = React.useState(null)
      const [form, setForm] = React.useState(null)

      React.useEffect(() => {
        if (!ctx) return undefined
        let svc
        try {
          svc = ctx.get ? ctx.get('configForms') : ctx.configForms
        } catch (e) {
          return undefined
        }
        if (!svc || typeof svc.get !== 'function') return undefined
        let f
        try {
          f = svc.get(NAMESPACE)
        } catch (e) {
          return undefined
        }
        if (!f) return undefined
        setForm(f)
        const update = () => setSnap(f.getSnapshot ? f.getSnapshot() : null)
        update()
        return typeof f.subscribe === 'function' ? f.subscribe(update) : undefined
      }, [ctx])

      return { form, snap }
    }

    function DockButton(props) {
      const { emoji, label, active, disabled, onClick } = props
      return h('button', {
        type: 'button', role: 'radio', 'aria-checked': active ? 'true' : 'false',
        disabled, onClick,
        style: {
          display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', borderRadius: 10,
          cursor: disabled ? 'default' : 'pointer', font: 'inherit', fontSize: 13,
          fontWeight: active ? 700 : 500,
          border: active
            ? '2px solid var(--dsw-alias-accent, #2b5fd9)'
            : '1px solid var(--dsw-alias-border, #d5d9e0)',
          background: active
            ? 'var(--dsw-alias-accent-weak, #eaf1ff)'
            : 'var(--dsw-alias-surface, #ffffff)',
          color: 'var(--dsw-alias-text, #1d2129)',
        },
      },
        h('span', { 'aria-hidden': true }, emoji),
        h('span', null, label),
        active ? h('span', { 'aria-hidden': true }, '✓') : null)
    }

    function DockCard(props) {
      const ctx = props && props.ctx
      const { form, snap } = useConfigForm(ctx)
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)

      // Hide silently when the service/namespace isn't available on this surface.
      if (!form || !snap || snap.status === 'unavailable' || snap.status === 'loading') return null

      const naming = namingOf(snap.value)
      const writable = snap.writable === true
      const disabled = saving || !writable

      const choose = async (next) => {
        if (!form || saving || !writable) return
        setFailed(false)
        setSaving(true)
        try {
          let ok = false
          if (typeof form.set === 'function') ok = await form.set(VALUE_PATH, next)
          else ok = await form.mutate([{ op: 'set', path: [VALUE_PATH], value: next }])
          if (ok === false) setFailed(true)
        } catch (e) {
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }

      return h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap',
          margin: '6px 2px 0', padding: '8px 10px', borderRadius: 12, fontSize: 13,
          background: 'var(--dsw-alias-surface-weak, #f5f7fa)',
          border: '1px solid var(--dsw-alias-border, #e3e6ea)',
        },
      },
        h('span', { style: { fontWeight: 700 } }, '📁 ' + T.cardTitle),
        failed ? h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-danger, #d4380d)' } }, T.failed) : null,
        h('div', {
          role: 'radiogroup', 'aria-label': T.cardTitle,
          style: { display: 'flex', gap: 8, marginLeft: 'auto' },
        },
          h(DockButton, { emoji: '📅', label: T.dateLabel, active: naming === 'date', disabled, onClick: () => choose('date') }),
          h(DockButton, { emoji: '📝', label: T.titleLabel, active: naming === 'title', disabled, onClick: () => choose('title') }),
        ))
    }

    // ── Settings page section (sidebar entry under ⚙ Settings) ────────────────
    //
    // Registered into `settings.section`, so it appears as its own page in the
    // Settings navigation (like 模型 / 插件管理 / 鲸鱼娘备份). Reads and writes the
    // `naming` config through the shared `configForms` service, exactly like the
    // dock card, but laid out as a full settings page.

    function SettingsSection(props) {
      const ctx = props && props.ctx
      const { form, snap } = useConfigForm(ctx)
      const [saving, setSaving] = React.useState(false)
      const [failed, setFailed] = React.useState(false)
      const [saved, setSaved] = React.useState(false)

      if (!form || !snap || snap.status === 'unavailable') {
        return h('div', { style: { fontSize: 14, opacity: 0.7 } }, T.unavailable)
      }
      if (snap.status === 'loading') {
        return h('div', { style: { fontSize: 14, opacity: 0.7 } }, T.loading)
      }

      const naming = namingOf(snap.value)
      const writable = snap.writable === true
      const disabled = saving || !writable

      const choose = async (next) => {
        if (!form || saving || !writable || next === naming) return
        setFailed(false)
        setSaved(false)
        setSaving(true)
        try {
          let ok
          if (typeof form.set === 'function') ok = await form.set(VALUE_PATH, next)
          else ok = await form.mutate([{ op: 'set', path: [VALUE_PATH], value: next }])
          if (ok === false) setFailed(true)
          else setSaved(true)
        } catch (e) {
          setFailed(true)
        } finally {
          setSaving(false)
        }
      }

      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 860 } },
        // Page header
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 14 } },
          h('div', {
            'aria-hidden': true,
            style: {
              width: 48, height: 48, borderRadius: 12, flex: '0 0 auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26,
              background: 'var(--dsw-alias-accent-weak, #eaf1ff)',
            },
          }, '📁'),
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 3 } },
            h('div', { style: { fontWeight: 700, fontSize: 20 } }, T.sectionTitle),
            h('div', { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.5 } }, T.sectionDesc),
          ),
        ),

        // The one setting card
        h('div', {
          style: {
            border: '1px solid var(--dsw-alias-border, #e3e6ea)', borderRadius: 14,
            padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 14,
            background: 'var(--dsw-alias-surface, #ffffff)',
          },
        },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
            h('div', { style: { fontWeight: 700, fontSize: 15 } }, T.panelTitle),
            h('div', { style: { fontSize: 13, opacity: 0.7 } }, T.panelIntro),
          ),
          h('div', {
            role: 'radiogroup', 'aria-label': T.panelTitle,
            style: { display: 'flex', gap: 12, flexWrap: 'wrap' },
          },
            h(BigChoice, {
              emoji: '📅', title: T.dateLabel, example: T.dateExample,
              active: naming === 'date', disabled, onClick: () => choose('date'),
            }),
            h(BigChoice, {
              emoji: '📝', title: T.titleLabel, example: T.titleExample,
              active: naming === 'title', disabled, onClick: () => choose('title'),
            }),
          ),
          !writable
            ? h('div', { style: { fontSize: 12, color: 'var(--dsw-alias-danger, #d4380d)' } }, T.readOnly)
            : null,
          (saving || failed || saved)
            ? h('div', { style: { minHeight: 18 } },
                failed
                  ? h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-danger, #d4380d)' } }, T.failed)
                  : saving
                    ? h('span', { style: { fontSize: 12, opacity: 0.7 } }, T.saving)
                    : h('span', { style: { fontSize: 12, color: 'var(--dsw-alias-positive, #237804)' } }, T.saved))
            : null,
        ),

        // Explain the two modes, and the current effective value.
        h('div', {
          style: {
            fontSize: 13, lineHeight: 1.7, opacity: 0.85,
            padding: '14px 16px', borderRadius: 12,
            background: 'var(--dsw-alias-surface-weak, #f5f7fa)',
            border: '1px solid var(--dsw-alias-border, #e3e6ea)',
          },
        },
          h('div', null, h('b', null, T.dateLabel + '：'), T.helpDate),
          h('div', { style: { marginTop: 6 } }, h('b', null, T.titleLabel + '：'), T.helpTitle),
          h('div', { style: { marginTop: 6, opacity: 0.8 } }, T.helpLimit),
          h('div', { style: { marginTop: 10, fontWeight: 600 } }, T.current + (naming === 'title' ? T.titleLabel : T.dateLabel)),
        ),
      )
    }

    return {
      // `slots` is required; `configForms` is optional — a deployment without the
      // settings UI still loads this plugin, and the settings page/dock simply hide.
      inject: ['slots'],
      apply(ctx) {
        // 1) A real page in the Settings sidebar (like 模型 / 插件管理 / 鲸鱼娘备份).
        ctx.inject(['configForms'], (scope) => {
          scope.slots.inject('settings.section', () => scope.slots.register({
            name: 'settings.section',
            id: 'session-date-folders',
            order: 17,
            label: () => T.navLabel,
          }, () => h(SettingsSection, { ctx: scope })))
        })

        // 2) Also keep the panel on this bundle's page in Plugins.
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config', id: 'session-date-folders-panel',
          key: '@local/dsh-session-date-folders', order: 5,
        }, (props) => h(PagePanel, { form: props && props.form })))

        // 3) Compact always-visible card under the composer.
        ctx.inject(['configForms'], (scope) => {
          scope.slots.inject('conversation.composer.dock', () => scope.slots.register({
            name: 'conversation.composer.dock', id: 'session-date-folders-dock', order: 40,
          }, () => h(DockCard, { ctx: scope })))
        })

        // 3.5) The custom-name dialog, rendered in the frame-wide overlay layer.
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'session-date-folders-rename-dialog', order: 60,
        }, () => h(RenameDialog, {})))

        // 4) 会话右键菜单：一级「打开会话文件夹」+ 一级「重命名文件夹 ›」二级菜单
        //    （用会话标题命名 / 自定义命名… / 取消标题命名）。
        ctx.inject(['contextMenus'], (scope) => {
          const renameTo = (sessionId, name) => postApi({ op: 'rename', sessionId, name })
          const openFolder = (sessionId) => postApi({ op: 'open', sessionId })
          scope.effect(() => scope.contextMenus.register({
            id: 'session-date-folders.session-menu',
            target: 'session',
            order: 205,
            resolve: (target) => [
              {
                id: 'open-folder',
                label: T.menuOpenFolder,
                failureLabel: T.menuOpenFail,
                run: () => openFolder(target.sessionId),
              },
              {
                id: 'rename-folder',
                label: T.menuRename,
                icon: { key: 'workspace.rename' },
                children: [
                  {
                    id: 'rename-by-title',
                    label: T.menuByTitle,
                    failureLabel: T.menuFail,
                    run: () => renameTo(target.sessionId, target.displayTitle),
                  },
                  {
                    id: 'rename-custom',
                    label: T.menuCustom,
                    failureLabel: T.menuFail,
                    run: () => openRenameDialog(target.sessionId, target.displayTitle),
                  },
                  {
                    id: 'rename-clear',
                    label: T.menuClearTitle,
                    failureLabel: T.menuFail,
                    run: () => renameTo(target.sessionId, ''),
                  },
                ],
              },
            ],
          }), 'session-date-folders: session menu')
        })
      },
    }
  },
})
