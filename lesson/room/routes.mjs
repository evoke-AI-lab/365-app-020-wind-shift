import {dd365Files} from '../../lib/subject.ts'
import {page,en,changeLanguage,observation} from '../week-three/src/shared/ui.js'
export const design={main:{
 head:'header.studioHead',guide:'a:_tutorial',nav:[],undo:'a:_undo',redo:'a:_redo',
 save:'a:_save',open:'a:_menu>a:_open',reset:'a:_reset',currentCode:page,
 reading:observation,language:changeLanguage,guideTitle:()=>en()?'Walkthrough':'操作教學',
 files:[{action:'a:_export',caption:dd365Files.main_primary_1}],
}}
