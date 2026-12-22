#!/usr/bin/env node
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { parseArgs } = require('node:util')
const { name, version } = require('../package.json')
const id = name.split('/').pop()
const src = path.resolve(__dirname, '..', 'skill')

function stat(entry) {
  return fs.lstatSync(entry, { throwIfNoEntry: false })
}

// Check the packaged files only. Leave any extra files in an existing install alone.
function matches(source, dest) {
  if (!stat(dest)?.isDirectory()) return false
  return fs.readdirSync(source, { withFileTypes: true }).every(entry => {
    const a = path.join(source, entry.name)
    const b = path.join(dest, entry.name)
    if (entry.isDirectory()) return matches(a, b)
    return entry.isFile() && stat(b)?.isFile() && fs.readFileSync(a).equals(fs.readFileSync(b))
  })
}

function install() {
  const {values: opt, positionals} = parseArgs({
    options: {
      global: {type: 'boolean', short: 'g'},
      dir: {type: 'string', short: 'd'},
      'dry-run': {type: 'boolean'},
      help: {type: 'boolean', short: 'h'},
      version: {type: 'boolean', short: 'v'}
    },
    allowPositionals: true
  })
  if (opt.help) {
    console.log([
      name + ' ' + version + ' · Agent Skill',
      'Usage: npx ' + name + '@latest [install] [--global | --dir <folder>] [--dry-run]',
      '  default     Install into .agents/skills/' + id + ' in the current project',
      '  -g, --global  Use ~/.agents/skills/' + id + ' for this user',
      '  -d, --dir     Use <folder>/' + id + ' instead',
      '  --dry-run     Show destination and check for conflicts without writing',
      '  -v, --version Print version',
      '  -h, --help    Show this guide',
      'No existing skill is overwritten. 已有技能和本地修改不会被覆盖。'
    ].join('\n'))
    return
  }
  if (opt.version) return console.log(version)
  if (positionals.length && !(positionals.length === 1 && positionals[0] === 'install')) {
    throw new Error('Unknown command. Run with --help.')
  }
  if (opt.dir !== undefined && (opt.global || !opt.dir.trim())) {
    throw new Error('Specify either --global or --dir <folder>.')
  }
  const base = opt.dir ? path.resolve(opt.dir) : path.join(opt.global ? os.homedir() : process.cwd(), '.agents', 'skills')
  const dest = path.join(base, id)
  const skill = fs.readFileSync(path.join(src, 'SKILL.md'), 'utf8')
  if (!skill.split(/\r?\n/).includes('name: ' + id)) throw new Error('Unexpected skill metadata.')
  if (stat(dest)) {
    if (matches(src, dest)) return console.log('Already installed · 已安装 ' + dest)
    throw new Error('Existing path left untouched · 已保留原文件 ' + dest + '\nUse --dir <another folder> to download a separate copy.')
  }
  if (opt['dry-run']) return console.log('Would install · 安装位置 ' + dest)
  fs.mkdirSync(base, {recursive: true})
  const tmp = fs.mkdtempSync(path.join(base, '.' + id + '-'))
  try {
    fs.cpSync(src, tmp, {recursive: true, force: false, errorOnExist: true, filter(file) {
      const entry = fs.lstatSync(file)
      if (!entry.isDirectory() && !entry.isFile()) throw new Error('Unexpected entry ' + file)
      return true
    }})
    if (stat(dest)) throw new Error('Destination already exists. ' + dest)
    fs.renameSync(tmp, dest)
  } catch (err) {
    fs.rmSync(tmp, {recursive: true, force: true})
    throw err
  }
  console.log('Installed · 已安装 ' + name + '@' + version + '\n' + dest)
  console.log('Codex: $' + id)
}
try { install() } catch (err) {
  console.error(name + ': ' + err.message)
  process.exitCode = 1
}
